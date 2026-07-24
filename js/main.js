/* ================================
   MAIN.JS — Core Application Logic
   Happy Birthday Kalpana 🎉
   ================================
   Handles:
   - Celebrate button flow
   - Page transitions
   - Cake candle interaction
   - Gift box interaction
   - Message paragraph animations
   - Heart burst on click
   - Smooth scroll navigation
   - Explore button
   ================================ */

const App = (() => {
    'use strict';

    // ================================
    // CELEBRATE FLOW
    // ================================
    class CelebrateFlow {
        constructor() {
            this.celebrateBtn = document.getElementById('celebrateBtn');
            this.exploreBtn = document.getElementById('exploreBtn');
            this.heroSection = document.getElementById('hero');
            this.celebrationSection = document.getElementById('celebration');
            this.confettiCanvas = document.getElementById('confettiCanvas');
            this.fireworksContainer = document.getElementById('fireworksContainer');
            this.floatingHeartsContainer = document.getElementById('floatingHearts');

            this.confetti = null;
            this.fireworks = null;
            this.hearts = null;
            this.hasCelebrated = false;

            if (this.celebrateBtn) this.init();
        }

        init() {
            this.celebrateBtn.addEventListener('click', () => this.startCelebration());
            if (this.exploreBtn) {
                this.exploreBtn.addEventListener('click', () => this.scrollToContent());
            }
        }

        startCelebration() {
            if (this.hasCelebrated) return;
            this.hasCelebrated = true;

            // Smooth scroll to celebration section
            this.celebrationSection.style.display = 'flex';
            setTimeout(() => {
                this.celebrationSection.scrollIntoView({ behavior: 'smooth' });
            }, 100);

            // Start music
            const player = MusicPlayer.getPlayer();
            if (player) {
                setTimeout(() => player.play(), 500);
            }

            // Start confetti
            this.confetti = new Animations.ConfettiSystem();
            this.confetti.start(200);

            // Start fireworks
            this.fireworks = new Animations.FireworksSystem('fireworksContainer');
            setTimeout(() => this.fireworks.start(600), 300);

            // Start floating hearts
            this.hearts = new Animations.FloatingHearts('floatingHearts');
            setTimeout(() => this.hearts.start(150), 600);

            // Animate celebration section elements
            setTimeout(() => {
                document.querySelectorAll('#celebration [data-animate]').forEach(el => {
                    el.classList.add('animated');
                });
            }, 800);
        }

        scrollToContent() {
            const messageSection = document.getElementById('message');
            if (messageSection) {
                messageSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    // ================================
    // CAKE CANDLE INTERACTION
    // ================================
    class CakeInteraction {
        constructor() {
            this.candles = document.querySelectorAll('.candle');
            this.allBlownOut = false;
            if (this.candles.length > 0) this.init();
        }

        init() {
            this.candles.forEach(candle => {
                candle.addEventListener('click', () => this.blowOut(candle));
                candle.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.blowOut(candle);
                    }
                });
            });
        }

        blowOut(candle) {
            const flame = candle.querySelector('.candle__flame');
            const smoke = candle.querySelector('.candle__smoke');

            if (!flame || flame.classList.contains('candle__flame--out')) return;

            // Add smoke effect
            if (smoke) {
                smoke.classList.add('active');
                setTimeout(() => smoke.classList.remove('active'), 1500);
            }

            // Extinguish flame
            flame.classList.add('candle__flame--out');

            // Check if all candles are out
            this.checkAllOut();
        }

        checkAllOut() {
            const remaining = document.querySelectorAll('.candle__flame:not(.candle__flame--out)');
            if (remaining.length === 0 && !this.allBlownOut) {
                this.allBlownOut = true;
                this.onAllBlownOut();
            }
        }

        onAllBlownOut() {
            // Celebration effect when all candles are blown out
            const confetti = new Animations.ConfettiSystem();
            confetti.start(100);

            // Show a special message
            const instruction = document.querySelector('.cake__instruction');
            if (instruction) {
                instruction.textContent = '🎉 Happy Birthday Kalpana! 🎉';
                instruction.style.color = '#fbbf24';
                instruction.style.fontSize = '1.2rem';
                instruction.style.fontWeight = '600';
            }

            // Play a sound effect (optional)
            const audio = new Audio();
            // audio.src = 'assets/music/cheer.mp3'; // Uncomment to add cheer sound
            // audio.play();
        }
    }

    // ================================
    // GIFT BOX INTERACTION
    // ================================
    class GiftInteraction {
        constructor() {
            this.giftBoxes = document.querySelectorAll('.gift-box');
            if (this.giftBoxes.length > 0) this.init();
        }

        init() {
            this.giftBoxes.forEach(box => {
                box.addEventListener('click', () => this.openGift(box));
                box.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        this.openGift(box);
                    }
                });
                box.setAttribute('tabindex', '0');
                box.setAttribute('role', 'button');
            });
        }

        openGift(box) {
            if (box.classList.contains('opened')) return;

            box.classList.add('opened');

            // Create sparkle effect
            this.createSparkles(box);

            // Get gift type
            const giftType = box.dataset.gift;
            const reveal = box.querySelector('.gift-box__reveal');

            if (reveal) {
                reveal.style.opacity = '1';
                reveal.style.transform = 'scale(1)';
            }
        }

        createSparkles(box) {
            const rect = box.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            for (let i = 0; i < 12; i++) {
                const sparkle = document.createElement('div');
                const size = Math.random() * 6 + 4;
                const angle = (Math.PI * 2 * i) / 12;
                const distance = Math.random() * 80 + 40;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                sparkle.style.cssText = `
                    position: fixed;
                    left: ${centerX}px;
                    top: ${centerY}px;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${['#ff4e78', '#a855f7', '#fbbf24', '#ff8fb1'][Math.floor(Math.random() * 4)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    animation: sparkleBurst 0.8s ease-out forwards;
                    --sparkle-x: ${x}px;
                    --sparkle-y: ${y}px;
                `;

                document.body.appendChild(sparkle);

                setTimeout(() => {
                    if (sparkle.parentNode) sparkle.remove();
                }, 1000);
            }
        }
    }

    // ================================
    // MESSAGE PARAGRAPH ANIMATION
    // ================================
    class MessageAnimation {
        constructor() {
            this.paragraphs = document.querySelectorAll('.message-card__paragraph');
            if (this.paragraphs.length > 0) this.init();
        }

        init() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const paragraphs = entry.target.querySelectorAll('.message-card__paragraph');
                        paragraphs.forEach((p, index) => {
                            setTimeout(() => {
                                p.classList.add('visible');
                            }, index * 400);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            const card = document.querySelector('.message-card');
            if (card) observer.observe(card);
        }
    }

    // ================================
    // HEART BURST ON CLICK
    // ================================
    class HeartBurst {
        constructor() {
            this.init();
        }

        init() {
            document.addEventListener('click', (e) => {
                // Don't trigger on interactive elements
                if (e.target.closest('button') || e.target.closest('a') ||
                    e.target.closest('.gift-box') || e.target.closest('.candle') ||
                    e.target.closest('.music-player') || e.target.closest('.fab') ||
                    e.target.closest('.lightbox') || e.target.closest('.theme-toggle') ||
                    e.target.closest('.back-to-top')) return;

                this.burst(e.clientX, e.clientY);
            });
        }

        burst(x, y) {
            const hearts = ['❤️', '💖', '💕', '💗', '💓', '🩷'];
            const count = 8 + Math.floor(Math.random() * 8);

            for (let i = 0; i < count; i++) {
                const heart = document.createElement('div');
                const emoji = hearts[Math.floor(Math.random() * hearts.length)];
                const size = Math.random() * 16 + 12;
                const angle = (Math.PI * 2 * i) / count;
                const distance = Math.random() * 120 + 40;
                const xOffset = Math.cos(angle) * distance;
                const yOffset = Math.sin(angle) * distance;
                const duration = Math.random() * 0.6 + 0.4;

                heart.textContent = emoji;
                heart.style.cssText = `
                    position: fixed;
                    left: ${x}px;
                    top: ${y}px;
                    font-size: ${size}px;
                    pointer-events: none;
                    z-index: 9999;
                    transform: translate(0, 0);
                    transition: all ${duration}s cubic-bezier(0.4, 0, 0.2, 1);
                    opacity: 1;
                `;

                document.body.appendChild(heart);

                requestAnimationFrame(() => {
                    heart.style.transform = `translate(${xOffset}px, ${yOffset}px) scale(0.3)`;
                    heart.style.opacity = '0';
                });

                setTimeout(() => {
                    if (heart.parentNode) heart.remove();
                }, duration * 1000 + 100);
            }
        }
    }

    // ================================
    // SMOOTH SCROLL NAVIGATION
    // ================================
    class SmoothScroll {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    e.preventDefault();
                    const target = document.querySelector(anchor.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            });
        }
    }

    // ================================
    // INITIALIZE ALL
    // ================================
    function init() {
        new CelebrateFlow();
        new CakeInteraction();
        new GiftInteraction();
        new MessageAnimation();
        new HeartBurst();
        new SmoothScroll();
    }

    return {
        init
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', App.init);