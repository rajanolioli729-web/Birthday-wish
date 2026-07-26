/* ================================
   MUSIC.JS — Music Player Controller
   Happy Birthday Kalpana 🎉
   ================================
   Handles:
   - Music playback
   - Play/Pause toggle
   - Volume control
   - Progress bar
   - Mute toggle
   - Auto-play after user interaction
   ================================ */

const MusicPlayer = (() => {
    'use strict';

    class Player {
        constructor() {
            // Elements
            this.toggle = document.getElementById('musicToggle');
            this.controls = document.getElementById('musicControls');
            this.playBtn = document.getElementById('musicPlay');
            this.playIcon = this.playBtn?.querySelector('.play-icon');
            this.pauseIcon = this.playBtn?.querySelector('.pause-icon');
            this.muteBtn = document.getElementById('musicMute');
            this.volumeSlider = document.getElementById('musicVolume');
            this.progressBar = document.getElementById('musicProgress');
            this.progressFill = document.getElementById('musicProgressFill');
            this.currentTimeEl = document.getElementById('musicCurrentTime');
            this.durationEl = document.getElementById('musicDuration');
            this.titleEl = document.querySelector('.music-player__title');
            this.artistEl = document.querySelector('.music-player__artist');

            // Audio element
            this.audio = new Audio();
            this.audio.loop = true;
            this.audio.volume = 0.7;
            this.audio.preload = 'metadata';

            // State
            this.isPlaying = false;
            this.isMuted = false;
            this.isVisible = false;
            this.hasInteracted = false;
            this.trackIndex = 0;

            // Track list - Using MP4 video files as audio sources
            this.tracks = [
                {
                    src: 'assets/music/WhatsApp Video 2026-07-25 at 11.01.45.mp4',
                    title: 'Birthday Song 1',
                    artist: 'For Kalpana'
                },
                {
                    src: 'assets/music/WhatsApp Video 2026-07-25 at 11.01.46.mp4',
                    title: 'Birthday Song 2',
                    artist: 'For Kalpana'
                }
            ];

            // Add heartFloat keyframes if not exists
            this.addHeartFloatKeyframes();

            if (this.toggle) this.init();
        }

        init() {
            // Load first track
            this.loadTrack(0);

            // Event listeners
            this.toggle.addEventListener('click', () => this.toggleControls());

            if (this.playBtn) {
                this.playBtn.addEventListener('click', () => this.togglePlay());
            }

            if (this.muteBtn) {
                this.muteBtn.addEventListener('click', () => this.toggleMute());
            }

            if (this.volumeSlider) {
                this.volumeSlider.addEventListener('input', (e) => {
                    this.audio.volume = parseFloat(e.target.value);
                    if (this.sectionVolume) this.sectionVolume.value = e.target.value;
                    if (this.audio.volume === 0) {
                        this.muteBtn.textContent = '🔇';
                        if (this.sectionMute) this.sectionMute.textContent = '🔇';
                    } else {
                        this.muteBtn.textContent = '🔊';
                        if (this.sectionMute) this.sectionMute.textContent = '🔊';
                    }
                });
            }

            // Section elements (in-page music player)
            this.sectionPlay = document.getElementById('musicSectionPlay');
            this.sectionPrev = document.getElementById('musicSectionPrev');
            this.sectionNext = document.getElementById('musicSectionNext');
            this.sectionMute = document.getElementById('musicSectionMute');
            this.sectionVolume = document.getElementById('musicSectionVolume');
            this.sectionProgress = document.getElementById('musicSectionProgress');
            this.sectionProgressFill = document.getElementById('musicSectionProgressFill');
            this.sectionCurrentTime = document.getElementById('musicSectionCurrentTime');
            this.sectionDuration = document.getElementById('musicSectionDuration');
            this.sectionTitle = document.getElementById('musicSectionTitle');
            this.sectionArtist = document.getElementById('musicSectionArtist');

            // Prev/Next buttons
            const prevBtn = document.getElementById('musicPrev');
            const nextBtn = document.getElementById('musicNext');
            if (prevBtn) {
                prevBtn.addEventListener('click', () => this.prev());
            }
            if (nextBtn) {
                nextBtn.addEventListener('click', () => this.next());
            }

            // Section prev/next
            if (this.sectionPrev) {
                this.sectionPrev.addEventListener('click', () => this.prev());
            }
            if (this.sectionNext) {
                this.sectionNext.addEventListener('click', () => this.next());
            }

            if (this.progressBar) {
                this.progressBar.addEventListener('click', (e) => {
                    const rect = this.progressBar.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    this.audio.currentTime = percent * this.audio.duration;
                });
            }

            // Section progress bar click
            if (this.sectionProgress) {
                this.sectionProgress.addEventListener('click', (e) => {
                    const rect = this.sectionProgress.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    this.audio.currentTime = percent * this.audio.duration;
                });
            }

            // Section play button
            if (this.sectionPlay) {
                this.sectionPlay.addEventListener('click', () => this.togglePlay());
            }

            // Section mute button
            if (this.sectionMute) {
                this.sectionMute.addEventListener('click', () => this.toggleMute());
            }

            // Section volume slider
            if (this.sectionVolume) {
                this.sectionVolume.addEventListener('input', (e) => {
                    this.audio.volume = parseFloat(e.target.value);
                    if (this.audio.volume === 0) {
                        if (this.sectionMute) this.sectionMute.textContent = '🔇';
                        if (this.muteBtn) this.muteBtn.textContent = '🔇';
                    } else {
                        if (this.sectionMute) this.sectionMute.textContent = '🔊';
                        if (this.muteBtn) this.muteBtn.textContent = '🔊';
                    }
                });
            }

            // Audio events
            this.audio.addEventListener('timeupdate', () => this.updateProgress());
            this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
            this.audio.addEventListener('ended', () => this.onTrackEnd());

            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (e.code === 'Space' && e.target === document.body) {
                    e.preventDefault();
                    this.togglePlay();
                }
            });

            // Auto-play after first user interaction
            const enableAudio = () => {
                if (!this.hasInteracted) {
                    this.hasInteracted = true;
                    // Don't auto-play, but enable audio context
                    document.removeEventListener('click', enableAudio);
                    document.removeEventListener('touchstart', enableAudio);
                }
            };

            document.addEventListener('click', enableAudio);
            document.addEventListener('touchstart', enableAudio);
        }

        loadTrack(index) {
            if (index < 0 || index >= this.tracks.length) return;
            this.trackIndex = index;
            const track = this.tracks[index];

            this.audio.src = track.src;
            this.audio.load();

            if (this.titleEl) this.titleEl.textContent = track.title;
            if (this.artistEl) this.artistEl.textContent = track.artist;
            if (this.sectionTitle) this.sectionTitle.textContent = track.title;
            if (this.sectionArtist) this.sectionArtist.textContent = track.artist;
        }

        toggleControls() {
            this.isVisible = !this.isVisible;
            this.controls.classList.toggle('visible', this.isVisible);
        }

        togglePlay() {
            if (this.audio.paused) {
                this.play();
            } else {
                this.pause();
            }
        }

        play() {
            // Try to create audio context on user gesture
            if (this.audio.context && this.audio.context.state === 'suspended') {
                this.audio.context.resume();
            }

            this.audio.play().then(() => {
                this.isPlaying = true;
                // Floating player icons
                if (this.playIcon) this.playIcon.style.display = 'none';
                if (this.pauseIcon) this.pauseIcon.style.display = 'inline';
                this.toggle.classList.add('playing');
                this.toggle.classList.add('active');
                // Section player icons
                if (this.sectionPlay) {
                    const secPlayIcon = this.sectionPlay.querySelector('.play-icon');
                    const secPauseIcon = this.sectionPlay.querySelector('.pause-icon');
                    if (secPlayIcon) secPlayIcon.style.display = 'none';
                    if (secPauseIcon) secPauseIcon.style.display = 'inline';
                }
            }).catch(err => {
                console.warn('Music playback requires user interaction:', err);
            });
        }

        pause() {
            this.audio.pause();
            this.isPlaying = false;
            // Floating player icons
            if (this.playIcon) this.playIcon.style.display = 'inline';
            if (this.pauseIcon) this.pauseIcon.style.display = 'none';
            this.toggle.classList.remove('playing');
            // Section player icons
            if (this.sectionPlay) {
                const secPlayIcon = this.sectionPlay.querySelector('.play-icon');
                const secPauseIcon = this.sectionPlay.querySelector('.pause-icon');
                if (secPlayIcon) secPlayIcon.style.display = 'inline';
                if (secPauseIcon) secPauseIcon.style.display = 'none';
            }
        }

        toggleMute() {
            this.isMuted = !this.isMuted;
            this.audio.muted = this.isMuted;
            const muteText = this.isMuted ? '🔇' : '🔊';
            this.muteBtn.textContent = muteText;
            if (this.sectionMute) this.sectionMute.textContent = muteText;
        }

        updateProgress() {
            if (this.audio.duration) {
                const percent = (this.audio.currentTime / this.audio.duration) * 100;
                this.progressFill.style.width = `${percent}%`;
                this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
                // Update section progress
                if (this.sectionProgressFill) {
                    this.sectionProgressFill.style.width = `${percent}%`;
                }
                if (this.sectionCurrentTime) {
                    this.sectionCurrentTime.textContent = this.formatTime(this.audio.currentTime);
                }
            }
        }

        updateDuration() {
            this.durationEl.textContent = this.formatTime(this.audio.duration);
            if (this.sectionDuration) {
                this.sectionDuration.textContent = this.formatTime(this.audio.duration);
            }
        }

        onTrackEnd() {
            // Loop to next track
            this.next();
        }

        next() {
            const nextIndex = (this.trackIndex + 1) % this.tracks.length;
            this.loadTrack(nextIndex);
            if (this.isPlaying) {
                this.play();
            }
        }

        prev() {
            const prevIndex = (this.trackIndex - 1 + this.tracks.length) % this.tracks.length;
            this.loadTrack(prevIndex);
            if (this.isPlaying) {
                this.play();
            }
        }

        formatTime(seconds) {
            if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        addHeartFloatKeyframes() {
            if (!document.getElementById('heartFloatKeyframes')) {
                const style = document.createElement('style');
                style.id = 'heartFloatKeyframes';
                style.textContent = `
                    @keyframes heartFloat {
                        0% {
                            transform: translateY(0) rotate(0deg) scale(1);
                            opacity: 0;
                        }
                        10% {
                            opacity: 0.6;
                            transform: translateY(-20px) rotate(-5deg) scale(1.1);
                        }
                        50% {
                            opacity: 0.4;
                            transform: translateY(-40vh) rotate(5deg) scale(0.9);
                        }
                        100% {
                            transform: translateY(-110vh) rotate(-10deg) scale(0.5);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }

    // Initialize player
    let player = null;

    function init() {
        player = new Player();
    }

    function getPlayer() {
        return player;
    }

    return {
        init,
        getPlayer
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', MusicPlayer.init);