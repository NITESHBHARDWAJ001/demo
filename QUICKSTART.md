# 🚀 Quick Start Guide

## Step 1: Install Dependencies

Open your terminal in the `web-desino` folder and run:

```cmd
npm install
```

This will install:
- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion 11
- React Router 6
- Lenis (smooth scroll)
- All dev dependencies

## Step 2: Start Development Server

```cmd
npm run dev
```

Your site will open at `http://localhost:5173`

## Step 3: Explore the Website

Navigate through all pages:
- **Home** (`/`) - All sections with animations
- **Services** (`/services`) - Service grid
- **Projects** (`/projects`) - Case studies
- **Blog** (`/blog`) - Articles
- **About** (`/about`) - Company story
- **Contact** (`/contact`) - Contact form

## 🎨 What You'll See

### Home Page Sections (in order):
1. **Hero** - Orbiting circles animation with 20k+ specialists
2. **Services** - 9 services with animated custom icons
3. **Goals Accordion** - "What do you want to achieve?" expandable cards
4. **Vision** - 3-column layout with central robot visual
5. **Projects** - Hover-zoom case studies
6. **Interactive Demo** - "Hover me and star GitHub" section
7. **Global Reach** - Country badges
8. **Team** - Team member grid
9. **About Story** - Animated stats
10. **Blogs** - Article preview cards
11. **Testimonials** - Auto-rotating quotes
12. **CTA** - Final call-to-action

### Interactive Features:
- ✅ **Smooth scrolling** (Lenis)
- ✅ **Custom cursor** (desktop only)
- ✅ **Hover animations** on all cards
- ✅ **Service icons animate** continuously
- ✅ **Accordion expands/collapses** smoothly
- ✅ **Projects zoom on hover**
- ✅ **Testimonials auto-rotate** every 4 seconds
- ✅ **Mobile hamburger menu** animates

## 📦 Build for Production

```cmd
npm run build
```

This creates an optimized build in the `dist/` folder.

To preview the production build:

```cmd
npm run preview
```

## 🎨 Customization Tips

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  accent: '#YOUR_COLOR',
  cyanAccent: '#YOUR_COLOR',
}
```

### Add a Service
Edit `src/data/services.js`:
```js
{ id: 10, title: 'Your Service', desc: '...', icon: 'web', color: 'from-blue-500 to-cyan-400' }
```

### Add a Project
Edit `src/data/projects.js`:
```js
{ id: 5, title: 'Project', image: 'https://...', stack: ['React'], country: 'USA', result: '...' }
```

### Add a Blog Post
Edit `src/data/blogs.js`:
```js
{ id: 4, slug: 'new-post', title: '...', thumbnail: 'url', excerpt: '...', content: ['...'] }
```

## 🐛 Troubleshooting

### Port already in use?
```cmd
npm run dev -- --port 3000
```

### Dependencies not installing?
```cmd
npm cache clean --force
npm install
```

### Build fails?
Check for errors:
```cmd
npm run build
```

## 📚 Documentation

- Full feature list: See `FEATURES.md`
- Project README: See `README.md`
- Tech docs:
  - [Vite](https://vitejs.dev)
  - [React](https://react.dev)
  - [Tailwind CSS](https://tailwindcss.com)
  - [Framer Motion](https://www.framer.com/motion)
  - [React Router](https://reactrouter.com)

## 🎯 Next Steps

1. **Customize content** in `src/data/` files
2. **Add real images** (replace Unsplash URLs)
3. **Connect contact form** to backend/email service
4. **Deploy** to Vercel/Netlify
5. **Add analytics** (Google Analytics, Plausible, etc.)
6. **Set up domain** and SSL

## 🚀 Deployment

### Vercel (Recommended)
```cmd
npm install -g vercel
vercel
```

### Netlify
Drag the `dist/` folder to Netlify Drop

### GitHub Pages
```cmd
npm run build
# Push dist/ to gh-pages branch
```

---

**You're all set!** Enjoy your premium IT agency website. 🎉
