/* ================================
/* ================================
   GALLERY.JS — Photo Gallery & Timeline
   Happy Birthday Kalpana 🎉
   ================================
   Handles:
   - Column-based masonry gallery (natural image sizes)
   - Photo management system (add/remove/reorder)
   - Lightbox viewer with keyboard navigation
   - Memories timeline
   - Lazy loading
   ================================ */

const Gallery = (() => {
    'use strict';

    // ================================
    // 📸 PHOTO MANAGEMENT
    // ================================
    // TO ADD PHOTOS:
    //   1. Put your images in /assets/images/ folder
    //   2. Add entry below with filename
    //   3. Done! Gallery auto-adapts

    const galleryImages = [
        { src: 'assets/images/photo3.jpg', alt: 'Cherished time together', caption: '🌟 Cherished Memories' },
        { src: 'assets/images/photo4.jpg', alt: 'Happy celebration moment', caption: '🎉 Happy Times' },
        { src: 'assets/images/photo7.jpg', alt: 'Wonderful day together', caption: '⭐ Wonderful Days' },
        { src: 'assets/images/photo5.jpg', alt: 'Precious family moment', caption: '💕 Precious Moments' },
        { src: 'assets/images/photo6.jpg', alt: 'Beautiful smile and joy', caption: '😊 Joy & Happiness' },
        { src: 'assets/images/photo8.jpg', alt: 'Another beautiful memory', caption: '🌸 Beautiful Memories' },
        { src: 'assets/images/photo1.jpg', alt: 'Beautiful birthday memory', caption: '💖 A Beautiful Memory Together' },
        { src: 'assets/images/photo2.jpg', alt: 'Special moment captured', caption: '✨ Special Moments' }
    ];

    // ================================
    // TIMELINE DATA
    // ================================
    const timelineEvents = [
        { date: 'Day We Met', title: 'The Beginning', text: 'The day you came into our lives and made everything brighter.', icon: '🌟' },
        { date: 'Growing Up', title: 'First Steps', text: 'Watching you grow has been the greatest joy of all.', icon: '👣' },
        { date: 'School Days', title: 'Learning Together', text: 'From school adventures to life lessons, we learned together.', icon: '📚' },
        { date: 'Special Moments', title: 'Laughter & Tears', text: 'Through every laugh and every tear, we stood by each other.', icon: '💕' },
        { date: 'Today', title: 'Celebrating You', text: 'Today we celebrate the amazing person you have become.', icon: '🎉' }
    ];

    // ================================
    // MASONRY GALLERY (Natural Sizes)
    // ================================
    class MasonryGallery {
        constructor(containerId, images) {
            this.container = document.getElementById(containerId);
            this.images = images;
            this.currentIndex = 0;
            if (this.container) {
                this.render();
                this.initLightbox();
            }
        }

        getColumnCount() {
            const w = window.innerWidth;
            if (w < 500) return 2;
            if (w < 900) return 3;
            return 4;
        }

        getGapSize() {
            const w = window.innerWidth;
            if (w < 425) return '8px';
            if (w < 768) return '12px';
            return '16px';
        }

        render() {
            this.container.innerHTML = '';
            const cols = this.getColumnCount();
            const gap = this.getGapSize();
            
            // Create flex container
            this.container.style.cssText = `display:flex;gap:${gap};align-items:flex-start;width:100%;max-width:100%;`;
            
            const columns = [];
            const colHeights = new Array(cols).fill(0);
            
            for (let i = 0; i < cols; i++) {
                const col = document.createElement('div');
                col.style.cssText = `flex:1;display:flex;flex-direction:column;gap:${gap};min-width:0;`;
                columns.push(col);
                this.container.appendChild(col);
            }

            this.images.forEach((image, index) => {
                // Find shortest column
                const shortestCol = colHeights.indexOf(Math.min(...colHeights));
                
                const item = document.createElement('div');
                item.style.cssText = 'border-radius:16px;overflow:hidden;cursor:pointer;position:relative;background:linear-gradient(135deg,rgba(255,78,120,0.08),rgba(168,85,247,0.08));transition:transform 0.3s ease,box-shadow 0.3s ease;width:100%;max-width:100%;';

                const img = document.createElement('img');
                img.src = image.src;
                img.alt = image.alt;
                img.loading = 'lazy';
                img.style.cssText = 'width:100%;height:auto;display:block;max-width:100%;transition:transform 0.5s ease;';

                // On load, add height to column tracking
                img.onload = () => {
                    const h = img.naturalHeight / img.naturalWidth * 300;
                    colHeights[shortestCol] += h + 16;
                };

                // Error fallback
                img.onerror = function() {
                    this.style.display = 'none';
                    const ph = document.createElement('div');
                    ph.style.cssText = 'width:100%;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:rgba(255,255,255,0.5);font-size:14px;background:linear-gradient(135deg,rgba(255,78,120,0.1),rgba(168,85,247,0.1));border-radius:16px;';
                    ph.innerHTML = '<span style="font-size:2.5rem;">📸</span><span>Photo here</span>';
                    item.appendChild(ph);
                };

                // Overlay
                const overlay = document.createElement('div');
                overlay.style.cssText = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.7),transparent);opacity:0;transition:opacity 0.3s ease;display:flex;align-items:flex-end;padding:16px;pointer-events:none;';
                overlay.innerHTML = `<span style="color:white;font-size:14px;font-weight:500;">${image.caption}</span>`;

                // Hover (only on devices that support hover)
                const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
                if (!isTouchDevice) {
                    item.addEventListener('mouseenter', () => {
                        overlay.style.opacity = '1';
                        img.style.transform = 'scale(1.08)';
                        item.style.transform = 'translateY(-3px)';
                        item.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)';
                    });
                    item.addEventListener('mouseleave', () => {
                        overlay.style.opacity = '0';
                        img.style.transform = 'scale(1)';
                        item.style.transform = 'translateY(0)';
                        item.style.boxShadow = 'none';
                    });
                } else {
                    // On touch devices, show overlay by default
                    overlay.style.opacity = '0.8';
                    overlay.style.background = 'linear-gradient(to top,rgba(0,0,0,0.5),transparent)';
                }

                item.appendChild(img);
                item.appendChild(overlay);
                item.addEventListener('click', () => this.openLightbox(index));
                
                columns[shortestCol].appendChild(item);
                
                // Initial estimate (will be refined on image load)
                colHeights[shortestCol] += 250 + 16;
            });
        }

        initLightbox() {
            this.lightbox = document.getElementById('lightbox');
            this.lightboxImage = document.getElementById('lightboxImage');
            this.lightboxCaption = document.getElementById('lightboxCaption');
            this.lightboxClose = document.getElementById('lightboxClose');
            this.lightboxPrev = document.getElementById('lightboxPrev');
            this.lightboxNext = document.getElementById('lightboxNext');

            if (!this.lightbox) return;

            this.lightboxClose.onclick = () => this.closeLightbox();
            this.lightboxPrev.onclick = () => this.navigate(-1);
            this.lightboxNext.onclick = () => this.navigate(1);

            document.addEventListener('keydown', (e) => {
                if (!this.lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.navigate(-1);
                if (e.key === 'ArrowRight') this.navigate(1);
            });

            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) this.closeLightbox();
            });

            // Re-render on resize
            let resizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => this.render(), 300);
            });
        }

        openLightbox(index) {
            this.currentIndex = index;
            const image = this.images[index];
            this.lightboxImage.src = image.src;
            this.lightboxImage.alt = image.alt;
            this.lightboxCaption.textContent = image.caption;
            this.lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        closeLightbox() {
            this.lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        navigate(dir) {
            this.currentIndex = (this.currentIndex + dir + this.images.length) % this.images.length;
            const image = this.images[this.currentIndex];
            this.lightboxImage.src = image.src;
            this.lightboxImage.alt = image.alt;
            this.lightboxCaption.textContent = image.caption;
        }
    }

    // ================================
    // TIMELINE
    // ================================
    class Timeline {
        constructor(containerId, events) {
            this.container = document.getElementById(containerId);
            this.events = events;
            if (this.container) this.render();
        }

        render() {
            this.container.innerHTML = '';
            this.container.style.cssText = 'position:relative;max-width:800px;margin:0 auto;padding:32px 0;';

            const line = document.createElement('div');
            line.style.cssText = 'position:absolute;left:50%;top:0;bottom:0;width:2px;background:linear-gradient(180deg,#ff4e78,#a855f7,#fbbf24);transform:translateX(-50%);';
            this.container.appendChild(line);

            this.events.forEach((event, index) => {
                const item = document.createElement('div');
                item.style.cssText = 'position:relative;margin-bottom:48px;display:flex;align-items:flex-start;opacity:0;transform:translateY(30px);transition:all 0.8s ease;';

                const isLeft = index % 2 === 0;
                const content = document.createElement('div');
                content.style.cssText = `width:calc(50% - 50px);padding:24px;background:rgba(255,255,255,0.08);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.15);border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,0.12);transition:all 0.3s ease;${isLeft ? 'margin-right:auto' : 'margin-left:auto'};position:relative;z-index:1;`;

                content.innerHTML = `
                    <span style="color:#ff4e78;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;display:block;margin-bottom:8px;">${event.icon} ${event.date}</span>
                    <h3 style="font-family:'Playfair Display',serif;font-size:18px;color:${document.documentElement.getAttribute('data-theme') === 'dark' ? '#f8fafc' : '#1a1a2e'};margin-bottom:8px;">${event.title}</h3>
                    <p style="font-size:14px;color:${document.documentElement.getAttribute('data-theme') === 'dark' ? '#e2e8f0' : '#2d2d44'};opacity:0.8;line-height:1.7;">${event.text}</p>
                `;

                const dot = document.createElement('div');
                dot.style.cssText = 'position:absolute;left:50%;top:24px;transform:translateX(-50%);width:14px;height:14px;border-radius:50%;background:#ff4e78;border:3px solid #a855f7;z-index:2;box-shadow:0 0 20px rgba(255,78,120,0.3);';

                item.appendChild(dot);
                item.appendChild(content);
                this.container.appendChild(item);

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.2 });
                observer.observe(item);
            });
        }
    }

    // ================================
    // INIT
    // ================================
    function init() {
        new MasonryGallery('galleryGrid', galleryImages);
        new Timeline('timelineContainer', timelineEvents);
    }

    return { init, galleryImages, timelineEvents };
})();

document.addEventListener('DOMContentLoaded', Gallery.init);