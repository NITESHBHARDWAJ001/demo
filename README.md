# WebDesino – Premium IT Services Agency 🚀

A **stunning, modern, premium** IT agency website built with React, Vite, Tailwind CSS, and Framer Motion. Features cinematic animations, interactive elements, smooth scrolling, and Apple-level UI polish.

## ✨ Key Features

### 🎨 Premium UI/UX
- **Orbiting Circles Animation** – Hero section with animated 20k+ specialists visual
- **Service-Specific Animated Icons** – Custom SVG animations for each service (Web, Mobile, AI/ML, Cloud, etc.)
- **Interactive Hover Effects** – Cards transform with gradient overlays and smooth transitions
- **Glassmorphism Design** – Modern glass-effect cards throughout
- **Gradient Text & Accents** – Eye-catching blue-cyan gradient palette

### 🎬 Cinematic Animations
- **Framer Motion** – Scroll-reveal, fade-in, stagger, hover, and scale animations
- **Lenis Smooth Scroll** – Butter-smooth scrolling experience
- **Orbiting Elements** – Circular orbit animations with stars and geometric shapes
- **Auto-Playing Testimonials** – Smooth carousel with fade transitions
- **Interactive Demo Section** – "Hover me and star GitHub" with rotating visual

### 📱 Interactive Sections
1. **Hero** – Split layout with gradient text + orbiting circles
2. **Services Grid** – 9 services with animated custom icons + hover gradients
3. **Goals Accordion** – Expandable "What do you want to achieve?" cards (Motivate, Grow, Inspire, Attract)
4. **Vision Layout** – 3-column layout with central 3D robot/tech visual
5. **Projects Showcase** – Hover-zoom images with tech stack tags
6. **Interactive Demo** – Engaging hover interaction with orbiting stars
7. **Global Reach** – Country badges with glassmorphism
8. **Team Grid** – Circular avatars with fade-in animations
9. **Testimonials** – Auto-rotating client quotes
10. **CTA Section** – High-contrast gradient call-to-action

### 🛠️ Tech Stack
- **React 18** – Functional components + hooks
- **Vite** – Lightning-fast build tool
- **Tailwind CSS** – Utility-first styling with custom theme
- **Framer Motion** – Production-ready animation library
- **React Router** – Client-side routing
- **Lenis** – Smooth scroll library

## 🚀 Quick Start

### Install dependencies
```cmd
cd web-desino
npm install
```

### Run development server
```cmd
npm run dev
```

### Build for production
```cmd
npm run build
npm run preview
```

## 📁 Project Structure

```
web-desino/
├── src/
│   ├── pages/           # Route pages (Home, Services, Projects, Blog, About, Contact)
│   ├── sections/        # Home sections (Hero, Services, Projects, Vision, etc.)
│   ├── modules/         # Reusable components (Navbar, Footer, SectionHeader, etc.)
│   ├── data/            # Static data (services, projects, blogs, team, testimonials)
│   ├── utils/           # Animation variants
│   ├── hooks/           # useLenis smooth scroll hook
│   ├── layouts/         # SiteLayout wrapper
│   ├── index.css        # Global styles + Tailwind
│   └── main.jsx         # Entry point + router
├── public/              # Static assets (favicon, robots.txt, sitemap)
├── index.html           # HTML template with SEO meta tags
├── tailwind.config.js   # Custom Tailwind theme
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## 🎨 Color Palette

```css
--primary: #0F0F0F      /* Deep black */
--deep: #111827         /* Slate deep */
--accent: #3B82F6       /* Electric blue */
--cyan: #38BDF8         /* Cyan accent */
--light: #F9FAFB        /* Pure light */
```

## 🌐 Routes

- `/` – Home (all sections)
- `/services` – Services grid
- `/projects` – Case studies
- `/blog` – Article cards
- `/blog/:slug` – Individual blog post
- `/about` – Company story + stats
- `/contact` – Contact form

## 🔧 Customization

### Add New Service
Edit `src/data/services.js`:
```js
{ id: 10, title: 'New Service', desc: '...', icon: 'rocket', color: 'from-purple-500 to-pink-500' }
```

### Add New Project
Edit `src/data/projects.js`:
```js
{ id: 5, title: 'Project Name', image: 'url', stack: ['React', 'Node'], country: 'USA', result: '...' }
```

### Add New Blog Post
Edit `src/data/blogs.js`:
```js
{ id: 4, slug: 'new-post', title: '...', thumbnail: 'url', excerpt: '...', content: [...] }
```

## 📊 SEO

- ✅ Meta tags in `index.html`
- ✅ Open Graph image (`/og-banner.svg`)
- ✅ Sitemap (`/sitemap.xml`)
- ✅ Robots.txt (`/robots.txt`)

## 🎯 Performance

- ✅ Code-split routes (React Router)
- ✅ Optimized animations (Framer Motion)
- ✅ Lazy-loaded images
- ✅ Minimal bundle size

## 📦 Production Build

```cmd
npm run build
```

Output: `dist/` folder ready for deployment (Vercel, Netlify, etc.)

## 🌟 Highlights

This website showcases:
- **World-class UI/UX** inspired by top agencies (Apple, SiteKaro)
- **Smooth cinematic animations** that engage users
- **Service-specific visuals** that make tech feel tangible
- **Interactive storytelling** through accordion, hover effects, and scroll reveals
- **Premium branding** with gradient accents and glassmorphism
- **Fully responsive** design from mobile to 4K displays

Built to **attract international clients** and showcase IT services in a visually stunning, memorable way.

---

**WebDesino** – Where design meets engineering excellence. 🚀
