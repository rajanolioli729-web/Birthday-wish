# 🎉 Happy Birthday Kalpana

A premium, production-quality birthday website for my little sister Kalpana. Built with pure HTML5, CSS3, and modern JavaScript (ES6+).

## ✨ Features

- **Fullscreen Hero** with animated aurora background, floating balloons, stars, sparkles, and particles
- **Celebration Mode** with confetti, fireworks, floating hearts, and birthday music
- **Interactive Birthday Cake** with animated candles — click to blow them out!
- **Photo Gallery** with masonry layout, lazy loading, hover zoom, and lightbox
- **Memories Timeline** — beautiful vertical timeline with scroll animations
- **Wish Cards** with 3D tilt effect and hover glow
- **Interactive Gift Boxes** — click to reveal special gifts
- **Floating Music Player** with play/pause, volume, progress, and mute controls
- **Custom Cursor** with smooth ring follower
- **Scroll Progress Bar** at the top of the page
- **Back to Top** button
- **Dark/Light Theme Toggle** with localStorage persistence
- **Floating Action Button** for quick navigation
- **Scroll Animations** using Intersection Observer (fade, slide, scale)
- **Parallax Effects** on scroll
- **Heart Burst** on click anywhere
- **Ripple Effect** on buttons
- **Magnetic Hover** on buttons
- **Responsive Design** — 320px to 4K displays
- **Accessibility** — ARIA labels, keyboard support, focus styles
- **SEO** — Meta tags, Open Graph, Twitter Cards, structured data
- **Preloader** with animated spinner and progress bar

## 🚀 Quick Start

1. **Clone or download** this repository
2. Open `index.html` in your browser
3. Click **"Celebrate Now"** to start the experience!

## 📁 Project Structure

```
/
├── index.html              # Main HTML file
├── README.md               # This file
├── css/
│   ├── style.css           # Main stylesheet (variables, components, layout)
│   ├── animations.css      # All keyframes and scroll animations
│   └── responsive.css      # Responsive breakpoints (320px → 4K)
├── js/
│   ├── main.js             # Core app logic (celebrate flow, cake, gifts, etc.)
│   ├── animations.js       # Scroll animations, particles, confetti, fireworks, cursor
│   ├── music.js            # Music player controller
│   └── gallery.js          # Photo gallery, lightbox, timeline
└── assets/
    ├── images/             # Place your images here
    ├── icons/              # Favicon files
    └── music/              # Place your music files here
```

## 🖼️ How to Change Images

1. Place your images in the `assets/images/` folder
2. Open `js/gallery.js`
3. Find the `galleryImages` array (around line 20)
4. Update each entry:

```javascript
{
    src: 'assets/images/your-photo.jpg',  // Change this path
    alt: 'Description of the image',       // Change alt text
    caption: 'Your caption here',          // Change caption
    placeholder: '📸'                      // Emoji fallback
}
```

**Supported formats:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

## 🎵 How to Change Music

1. Place your music file in the `assets/music/` folder
2. Open `js/music.js`
3. Find the `tracks` array (around line 50)
4. Update the track entry:

```javascript
this.tracks = [
    {
        src: 'assets/music/your-song.mp3',  // Change this path
        title: 'Your Song Title',            // Change title
        artist: 'Artist Name'                // Change artist
    }
];
```

**Supported formats:** `.mp3`, `.wav`, `.ogg`, `.m4a`

## 🎨 How to Change Colors

Open `css/style.css` and find the `:root` section (around line 20). Update the CSS variables:

```css
:root {
    --color-pink: #ff4e78;           /* Primary pink */
    --color-pink-light: #ff8fb1;     /* Light pink */
    --color-pink-dark: #e8355e;      /* Dark pink */
    --color-purple: #a855f7;         /* Primary purple */
    --color-purple-light: #c084fc;   /* Light purple */
    --color-purple-dark: #7c3aed;    /* Dark purple */
    --color-gold: #fbbf24;           /* Gold accent */
    --color-gold-light: #fcd34d;     /* Light gold */
    --color-gold-dark: #f59e0b;      /* Dark gold */
}
```

## 💌 How to Edit the Birthday Message

Open `index.html` and find the **Message Section** (search for `id="message"`). Update the paragraphs inside:

```html
<div class="message-card__body">
    <p class="message-card__paragraph" data-paragraph="0">Your new message here</p>
    <p class="message-card__paragraph" data-paragraph="1">Another paragraph...</p>
    <!-- Add or remove paragraphs as needed -->
</div>
```

## 📝 How to Edit Timeline Events

Open `js/gallery.js` and find the `timelineEvents` array (around line 60):

```javascript
const timelineEvents = [
    {
        date: 'Your Date',
        title: 'Your Title',
        text: 'Your description',
        icon: '🌟'
    },
    // Add more events...
];
```

## 🌐 How to Deploy on GitHub Pages

1. Create a GitHub repository
2. Push all files to the repository
3. Go to **Settings** → **Pages**
4. Under "Branch", select `main` (or `master`)
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/repository-name/`

## 🚀 How to Deploy on Netlify

1. Create a Netlify account
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect your GitHub repository
4. Keep default settings (no build command needed)
5. Click **"Deploy site"**
6. Your site will be live at `https://random-name.netlify.app`

## 📱 Responsive Breakpoints

| Device | Width |
|--------|-------|
| Small phones | 320px |
| Medium phones | 375px |
| Large phones | 425px |
| Tablets | 768px |
| Laptops | 1024px |
| Desktops | 1440px |
| 4K displays | 2560px+ |

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus-visible styles
- Alt text on images
- Proper heading hierarchy
- Reduced motion support via `prefers-reduced-motion`

## ⚡ Performance

- Lazy loading for images
- Efficient DOM manipulation
- CSS animations over JavaScript where possible
- Passive scroll listeners
- Minimal layout shifts
- Optimized for 90+ Lighthouse score

## 🛠️ Built With

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Flexbox, Grid, animations
- **JavaScript (ES6+)** — Classes, modules, Intersection Observer, Canvas

## 📄 License

This project is open source and available for personal use.

## ❤️ Made with Love

Made with ❤️ by Big Brother for Kalpana — Shrawan 11

---

*If you have any questions or need help customizing, feel free to reach out!*