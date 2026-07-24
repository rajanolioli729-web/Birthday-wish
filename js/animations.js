/* ================================
   ANIMATIONS.JS — Scroll & Visual Animations
   Happy Birthday Kalpana 🎉
   ================================
   Handles:
   - Intersection Observer for scroll animations
   - Parallax effects
   - Particle system
   - Star field
   - Sparkle effects
   - Confetti system
   - Fireworks system
   - Floating hearts
   - Custom cursor
   - Ripple effect
   - 3D Tilt effect
   - Magnetic button effect
   ================================ */

const Animations = (() => {
    'use strict';

    // ================================
    // INTERSECTION OBSERVER
    // ================================
    class ScrollAnimator {
        constructor() {
            this.observer = null;
            this.init();
        }

        init() {
            const options = {
                root: null,
                rootMargin: '0px 0px -100px 0px',
                threshold: 0.1
            };

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const delay = el.dataset.delay || 0;

                        setTimeout(() => {
                            el.classList.add('animated');
                        }, delay);

                        this.observer.unobserve(el);
                    }
                });
            }, options);

            // Observe all elements with data-animate attribute
            document.querySelectorAll('[data-animate]').forEach(el => {
                this.observer.observe(el);
            });
        }

        // Re-observe new elements (useful for dynamically added content)
        refresh() {
            document.querySelectorAll('[data-animate]:not(.animated)').forEach(el => {
                this.observer.observe(el);
            });
        }
    }

    // ================================
    // PARALLAX
    // ================================
    class Parallax {
        constructor() {
            this.elements = document.querySelectorAll('[data-parallax]');
            this.init();
        }

        init() {
            if (this.elements.length === 0) return;

            window.addEventListener('scroll', () => {
                const scrollY = window.scrollY;

                this.elements.forEach(el => {
                    const speed = parseFloat(el.dataset.parallax) || 0.3;
                    const rect = el.getBoundingClientRect();
                    const center = rect.top + rect.height / 2;
                    const windowCenter = window.innerHeight / 2;
                    const offset = (center - windowCenter) * speed * 0.1;

                    el.style.transform = `translateY(${offset}px)`;
                });
            }, { passive: true });
        }
    }

    // ================================
    // PARTICLE SYSTEM
    // ================================
    class ParticleSystem {
        constructor(containerId, count = 50) {
            this.container = document.getElementById(containerId);
            this.count = count;
            this.particles = [];
            if (this.container) this.init();
        }

        init() {
            for (let i = 0; i < this.count; i++) {
                const particle = document.createElement('div');
                const size = Math.random() * 4 + 2;
                const isCircle = Math.random() > 0.5;

                particle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${this.getRandomColor()};
                    border-radius: ${isCircle ? '50%' : '2px'};
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.5 + 0.1};
                    pointer-events: none;
                    animation: floatSlow ${Math.random() * 6 + 4}s ease-in-out infinite;
                    animation-delay: ${Math.random() * 4}s;
                `;

                this.container.appendChild(particle);
                this.particles.push(particle);
            }
        }

        getRandomColor() {
            const colors = [
                'rgba(255, 78, 120, 0.6)',
                'rgba(168, 85, 247, 0.6)',
                'rgba(251, 191, 36, 0.6)',
                'rgba(255, 255, 255, 0.4)',
                'rgba(192, 132, 252, 0.6)'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
    }

    // ================================
    // STAR FIELD
    // ================================
    class StarField {
        constructor(containerId, count = 100) {
            this.container = document.getElementById(containerId);
            this.count = count;
            if (this.container) this.init();
        }

        init() {
            for (let i = 0; i < this.count; i++) {
                const star = document.createElement('div');
                const size = Math.random() * 3 + 1;

                star.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: #fff;
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    opacity: ${Math.random() * 0.8 + 0.2};
                    animation: twinkle ${Math.random() * 3 + 2}s ease-in-out infinite;
                    animation-delay: ${Math.random() * 3}s;
                    box-shadow: 0 0 ${size * 2}px rgba(255, 255, 255, 0.3);
                `;

                this.container.appendChild(star);
            }

            // Add twinkle keyframes if not exists
            if (!document.getElementById('twinkleKeyframes')) {
                const style = document.createElement('style');
                style.id = 'twinkleKeyframes';
                style.textContent = `
                    @keyframes twinkle {
                        0%, 100% { opacity: 0.2; transform: scale(0.8); }
                        50% { opacity: 1; transform: scale(1.2); }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }

    // ================================
    // SPARKLE EFFECT
    // ================================
    class SparkleEffect {
        constructor(containerId, interval = 300) {
            this.container = document.getElementById(containerId);
            this.interval = interval;
            this.timer = null;
            if (this.container) this.start();
        }

        start() {
            this.timer = setInterval(() => this.createSparkle(), this.interval);
        }

        stop() {
            if (this.timer) {
                clearInterval(this.timer);
                this.timer = null;
            }
        }

        createSparkle() {
            const sparkle = document.createElement('div');
            const size = Math.random() * 6 + 4;

            sparkle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${this.getRandomColor()};
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                pointer-events: none;
                box-shadow: 0 0 ${size * 3}px ${this.getRandomColor()};
                animation: sparkleFade ${Math.random() * 2 + 1}s ease-out forwards;
            `;

            this.container.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 3000);
        }

        getRandomColor() {
            const colors = [
                'rgba(255, 78, 120, 0.8)',
                'rgba(168, 85, 247, 0.8)',
                'rgba(251, 191, 36, 0.8)',
                'rgba(255, 255, 255, 0.6)'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
    }

    // ================================
    // CONFETTI SYSTEM
    // ================================
    class ConfettiSystem {
        constructor() {
            this.isRunning = false;
            this.colors = ['#ff4e78', '#a855f7', '#fbbf24', '#c084fc', '#ff8fb1', '#fcd34d', '#6bcb77', '#4d96ff'];
        }

        start(count = 150) {
            this.isRunning = true;
            for (let i = 0; i < count; i++) {
                setTimeout(() => this.createPiece(), i * 20);
            }
        }

        stop() {
            this.isRunning = false;
        }

        createPiece() {
            if (!this.isRunning) return;

            const piece = document.createElement('div');
            const size = Math.random() * 10 + 6;
            const color = this.colors[Math.floor(Math.random() * this.colors.length)];
            const isCircle = Math.random() > 0.5;
            const startX = Math.random() * 100;
            const duration = Math.random() * 3 + 2;
            const rotation = Math.random() * 720;

            piece.className = 'confetti-piece';
            piece.style.cssText = `
                left: ${startX}vw;
                top: -20px;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: ${isCircle ? '50%' : '2px'};
                --confetti-duration: ${duration}s;
                --confetti-rotation: ${rotation}deg;
                animation-delay: ${Math.random() * 0.5}s;
            `;

            document.body.appendChild(piece);

            setTimeout(() => {
                if (piece.parentNode) piece.remove();
            }, duration * 1000 + 500);
        }
    }

    // ================================
    // FIREWORKS SYSTEM
    // ================================
    class FireworksSystem {
        constructor(containerId) {
            this.container = document.getElementById(containerId);
            this.isRunning = false;
            this.timer = null;
            this.colors = ['#ff4e78', '#a855f7', '#fbbf24', '#ff8fb1', '#c084fc', '#fcd34d', '#ff6b6b', '#4d96ff'];
        }

        start(interval = 800) {
            this.isRunning = true;
            this.fire();
            this.timer = setInterval(() => this.fire(), interval);
        }

        stop() {
            this.isRunning = false;
            if (this.timer) {
                clearInterval(this.timer);
                this.timer = null;
            }
        }

        fire() {
            if (!this.isRunning) return;

            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.5;
            const particleCount = 30 + Math.floor(Math.random() * 30);
            const color = this.colors[Math.floor(Math.random() * this.colors.length)];

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                const size = Math.random() * 6 + 3;
                const angle = (Math.PI * 2 * i) / particleCount;
                const distance = Math.random() * 150 + 50;
                const xOffset = Math.cos(angle) * distance;
                const yOffset = Math.sin(angle) * distance;
                const duration = Math.random() * 0.8 + 0.6;

                particle.style.cssText = `
                    position: fixed;
                    left: ${x}px;
                    top: ${y}px;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    box-shadow: 0 0 ${size * 2}px ${color};
                    --particle-x: ${xOffset}px;
                    --particle-y: ${yOffset}px;
                    --firework-duration: ${duration}s;
                    animation: fireworkBurst ${duration}s ease-out forwards;
                `;

                document.body.appendChild(particle);

                setTimeout(() => {
                    if (particle.parentNode) particle.remove();
                }, duration * 1000 + 100);
            }
        }
    }

    // ================================
    // FLOATING HEARTS
    // ================================
    class FloatingHearts {
        constructor(containerId) {
            this.container = document.getElementById(containerId);
            this.isRunning = false;
            this.timer = null;
            this.hearts = ['❤️', '💖', '💕', '💗', '💓', '🩷'];
        }

        start(interval = 200) {
            this.isRunning = true;
            this.timer = setInterval(() => this.createHeart(), interval);
        }

        stop() {
            this.isRunning = false;
            if (this.timer) {
                clearInterval(this.timer);
                this.timer = null;
            }
        }

        createHeart() {
            if (!this.isRunning) return;

            const heart = document.createElement('div');
            const emoji = this.hearts[Math.floor(Math.random() * this.hearts.length)];
            const size = Math.random() * 20 + 16;
            const startX = Math.random() * 100;
            const duration = Math.random() * 4 + 3;

            heart.style.cssText = `
                position: fixed;
                left: ${startX}vw;
                bottom: -50px;
                font-size: ${size}px;
                pointer-events: none;
                z-index: 9998;
                opacity: ${Math.random() * 0.5 + 0.3};
                animation: heartFloat ${duration}s ease-in forwards;
            `;
            heart.textContent = emoji;

            document.body.appendChild(heart);

            setTimeout(() => {
                if (heart.parentNode) heart.remove();
            }, duration * 1000 + 200);
        }
    }

    // ================================
    // CUSTOM CURSOR
    // ================================
    class CustomCursor {
        constructor() {
            this.dot = document.getElementById('cursorDot');
            this.ring = document.getElementById('cursorRing');
            this.pos = { x: 0, y: 0 };
            this.mouse = { x: 0, y: 0 };
            this.speed = 0.15;

            if (!this.dot || !this.ring) return;
            if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

            this.init();
        }

        init() {
            document.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
                this.dot.style.left = `${e.clientX}px`;
                this.dot.style.top = `${e.clientY}px`;
            });

            // Smooth ring follow
            const animate = () => {
                this.pos.x += (this.mouse.x - this.pos.x) * this.speed;
                this.pos.y += (this.mouse.y - this.pos.y) * this.speed;
                this.ring.style.left = `${this.pos.x}px`;
                this.ring.style.top = `${this.pos.y}px`;
                requestAnimationFrame(animate);
            };
            animate();

            // Hover effects
            document.querySelectorAll('a, button, .gallery__item, .wish-card, .gift-box, .candle').forEach(el => {
                el.addEventListener('mouseenter', () => this.ring.classList.add('hover'));
                el.addEventListener('mouseleave', () => this.ring.classList.remove('hover'));
            });

            // Hide cursor when leaving window
            document.addEventListener('mouseleave', () => this.ring.classList.add('hidden'));
            document.addEventListener('mouseenter', () => this.ring.classList.remove('hidden'));
        }
    }

    // ================================
    // RIPPLE EFFECT
    // ================================
    class RippleEffect {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('.btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const ripple = btn.querySelector('.btn__ripple');
                    if (!ripple) return;

                    const rect = btn.getBoundingClientRect();
                    const size = Math.max(rect.width, rect.height);
                    const x = e.clientX - rect.left - size / 2;
                    const y = e.clientY - rect.top - size / 2;

                    ripple.style.cssText = `
                        width: ${size}px;
                        height: ${size}px;
                        left: ${x}px;
                        top: ${y}px;
                    `;

                    // Clone and replace to restart animation
                    const newRipple = ripple.cloneNode(true);
                    ripple.parentNode.replaceChild(newRipple, ripple);
                });
            });
        }
    }

    // ================================
    // 3D TILT EFFECT
    // ================================
    class TiltEffect {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('[data-tilt]').forEach(el => {
                el.addEventListener('mousemove', (e) => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -8;
                    const rotateY = ((x - centerX) / centerX) * 8;

                    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                });

                el.addEventListener('mouseleave', () => {
                    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
                });
            });
        }
    }

    // ================================
    // MAGNETIC BUTTON EFFECT
    // ================================
    class MagneticEffect {
        constructor() {
            this.init();
        }

        init() {
            document.querySelectorAll('.btn').forEach(btn => {
                btn.addEventListener('mousemove', (e) => {
                    const rect = btn.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;
                    const strength = 0.3;

                    btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
                });

                btn.addEventListener('mouseleave', () => {
                    btn.style.transform = '';
                });
            });
        }
    }

    // ================================
    // SCROLL PROGRESS BAR
    // ================================
    class ScrollProgress {
        constructor() {
            this.bar = document.getElementById('progressBarFill');
            if (!this.bar) return;
            this.init();
        }

        init() {
            window.addEventListener('scroll', () => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = (scrollTop / docHeight) * 100;
                this.bar.style.width = `${Math.min(progress, 100)}%`;
            }, { passive: true });
        }
    }

    // ================================
    // BACK TO TOP
    // ================================
    class BackToTop {
        constructor() {
            this.btn = document.getElementById('backToTop');
            if (!this.btn) return;
            this.init();
        }

        init() {
            window.addEventListener('scroll', () => {
                if (window.scrollY > 500) {
                    this.btn.classList.add('visible');
                } else {
                    this.btn.classList.remove('visible');
                }
            }, { passive: true });

            this.btn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // ================================
    // THEME TOGGLE
    // ================================
    class ThemeToggle {
        constructor() {
            this.btn = document.getElementById('themeToggle');
            if (!this.btn) return;
            this.init();
        }

        init() {
            // Check saved preference
            const saved = localStorage.getItem('theme');
            if (saved === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            }

            this.btn.addEventListener('click', () => {
                const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                if (isDark) {
                    document.documentElement.removeAttribute('data-theme');
                    localStorage.setItem('theme', 'light');
                } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('theme', 'dark');
                }
            });
        }
    }

    // ================================
    // FLOATING ACTION BUTTON
    // ================================
    class FAB {
        constructor() {
            this.trigger = document.getElementById('fabTrigger');
            this.menu = document.getElementById('fabMenu');
            if (!this.trigger || !this.menu) return;
            this.init();
        }

        init() {
            this.trigger.addEventListener('click', () => {
                this.trigger.classList.toggle('active');
                this.menu.classList.toggle('visible');
            });

            // Close menu on item click
            this.menu.querySelectorAll('.fab__item').forEach(item => {
                item.addEventListener('click', () => {
                    this.trigger.classList.remove('active');
                    this.menu.classList.remove('visible');

                    const target = item.dataset.target;
                    if (target) {
                        const el = document.getElementById(target);
                        if (el) {
                            el.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                });
            });

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.fab')) {
                    this.trigger.classList.remove('active');
                    this.menu.classList.remove('visible');
                }
            });
        }
    }

    // ================================
    // PRELOADER
    // ================================
    class Preloader {
        constructor() {
            this.preloader = document.getElementById('preloader');
            this.bar = document.getElementById('preloaderBar');
            if (!this.preloader) return;
            this.init();
        }

        init() {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15 + 5;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    setTimeout(() => this.hide(), 300);
                }
                this.bar.style.width = `${Math.min(progress, 100)}%`;
            }, 200);
        }

        hide() {
            this.preloader.classList.add('preloader--hidden');
            setTimeout(() => {
                this.preloader.style.display = 'none';
            }, 800);
        }
    }

    // ================================
    // INITIALIZE ALL
    // ================================
    function init() {
        new Preloader();
        new ScrollAnimator();
        new Parallax();
        new ParticleSystem('particles', 40);
        new StarField('stars', 80);
        new SparkleEffect('sparkles', 400);
        new CustomCursor();
        new RippleEffect();
        new TiltEffect();
        new MagneticEffect();
        new ScrollProgress();
        new BackToTop();
        new ThemeToggle();
        new FAB();
    }

    // Export public API
    return {
        init,
        ConfettiSystem,
        FireworksSystem,
        FloatingHearts,
        ScrollAnimator
    };
})();

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', Animations.init);