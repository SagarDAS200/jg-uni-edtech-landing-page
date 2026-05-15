# JG Uni — Modern EdTech Landing Page

A premium, modern educational landing page built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**. Designed with a dark theme, glassmorphism effects, smooth animations, and responsive layouts inspired by modern SaaS design systems like Stripe, Vercel, and Linear.

## ✨ Features

- **Dark Modern UI** with glassmorphism cards and gradient effects
- **Framer Motion** animations — fade-ups, stagger, floating, scroll-triggered
- **Fully Responsive** — Mobile, Tablet, Laptop, Large screens
- **Sticky Navbar** with transparent-to-glass scroll effect and mobile menu
- **Animated Counters** in the About section
- **Testimonials Carousel** with navigation controls
- **Timeline Layout** in Why Choose Us section
- **Scroll Progress Indicator** at the top
- **Premium Typography** — Inter + Sora fonts via `next/font`
- **SEO Optimized** with metadata, semantic HTML, and proper heading hierarchy

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css          # Design system, animations, utilities
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── Button.tsx           # Reusable button (primary/secondary/ghost)
│   ├── GlassCard.tsx        # Glassmorphism card component
│   ├── ScrollProgress.tsx   # Scroll progress bar
│   ├── SectionHeading.tsx   # Animated section heading
│   └── SectionWrapper.tsx   # Scroll-animated section wrapper
├── sections/
│   ├── Navbar.tsx           # Sticky navigation with mobile menu
│   ├── Hero.tsx             # Hero with floating cards & stats
│   ├── About.tsx            # About with animated counters
│   ├── Programs.tsx         # Program cards (6 tracks)
│   ├── WhyChooseUs.tsx      # Timeline benefits layout
│   ├── Testimonials.tsx     # Carousel testimonials
│   ├── CTA.tsx              # Call-to-action section
│   └── Footer.tsx           # Footer with links & newsletter
└── public/                  # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd jguni-redesign

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.2.6 | App Router framework |
| React | 19.2.4 | UI library |
| Tailwind CSS | 4.x | Utility-first CSS |
| Framer Motion | 12.x | Animations |
| Lucide React | 1.x | Icons |
| TypeScript | 5.x | Type safety |

## 📦 Deployment (Vercel)

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or deploy to production
vercel --prod
```

### Environment Setup

No environment variables are required for this landing page.

## 🎨 Design System

### Colors
- **Brand**: Indigo palette (`#6366f1` primary)
- **Accent**: Emerald (`#10b981`)
- **Surface**: Slate dark tones
- **Background**: Deep navy (`#030014`)

### Fonts
- **Inter** — Body text, UI elements
- **Sora** — Headings, display text

### Effects
- Glassmorphism with `backdrop-blur`
- Gradient borders with animated shift
- Glow shadows on hover
- Dot grid patterns
- Animated blob backgrounds

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1280px
- **Large**: > 1280px

## 📄 License

MIT License — feel free to use for personal or commercial projects.
