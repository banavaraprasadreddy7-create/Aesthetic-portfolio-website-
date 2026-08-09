# Portfolio Website - Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# 1. Create Project
npm create vite@latest portfolio-website -- --template react-ts
cd portfolio-website

# 2. Install Dependencies
npm install framer-motion react-router-dom lucide-react three @react-three/fiber @react-three/drei clsx tailwind-merge

# 3. Install Dev Dependencies  
npm install -D tailwindcss postcss autoprefixer @types/three
npx tailwindcss init -p

# 4. Run Development Server
npm run dev

# 5. Build for Production
npm run build
```

---

## 🎨 Key Design Specifications

### Color Palette
- **Primary Orange**: `#f97316` (Tailwind: `primary-500`)
- **Dark Background**: `#020617` (Tailwind: `dark-950`)
- **Accent Purple**: `#a855f7`
- **Accent Blue**: `#3b82f6`

### Gradients
```css
/* Hero Gradient */
background: linear-gradient(135deg, #f97316, #fb923c, #fdba74);

/* Glass Card */
background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,140,0,0.15));

/* Glow Effect */
box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
```

### Typography
- **Font**: Inter (sans-serif)
- **Headings**: Bold, 4xl-8xl sizes
- **Body**: Regular, base-lg sizes

---

## 🎭 Animation Specifications

### Framer Motion Variants

```typescript
// Fade In Up
{
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
}

// Stagger Children
{
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
}

// Letter Animation (for name)
{
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

// 3D Card Rotation
{
  rotateX: useTransform(y, [-0.5, 0.5], [10, -10]),
  rotateY: useTransform(x, [-0.5, 0.5], [-10, 10])
}
```

### CSS Animations

```css
/* Gradient Animation */
@keyframes gradient-xy {
  0%, 100% { background-position: left center; }
  50% { background-position: right center; }
}

/* Float Animation */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

/* Scrolling Banner */
@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
```

---

## 🔧 Component Structure

### Navigation
```typescript
<Navbar>
  - Logo (JR)
  - Nav Links (About, Experience, Skills, Contact)
  - Resume Button
  - Scroll Progress Indicator
</Navbar>
```

### Hero Section
```typescript
<Hero>
  - Gradient Background with Animated Orbs
  - Professional Image with Overlay
  - "HI I'M" text
  - Name with Letter-by-Letter Animation
  - Tagline "THE HUMAN BEHIND THE CODE"
  - Description "Crafting Digital Experiences with Soul"
  - CTA Buttons
  - Scroll Indicator
</Hero>
```

### Skills Section
```typescript
<Skills>
  - Section Title
  - Tab Navigation (Frontend, Backend, Tools, AI Tools)
  - Background Category Title (large, faded)
  - Grid of 3D Glassmorphic Cards
    - Icon
    - Name
    - Proficiency Bar
    - Hover: 3D Rotation + Glow
</Skills>
```

### Experience Section
```typescript
<Experience>
  - Section Title
  - Timeline of Experience Cards
    - Company & Role
    - Duration & Location
    - Achievements List
    - Technology Badges
</Experience>
```

---

## 💎 Glassmorphic Card Effect

```css
.glass-card {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.1), 
    rgba(255, 140, 0, 0.15)
  );
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  border-radius: 16px;
}

/* Hover Effect */
.glass-card:hover {
  transform: translateY(-10px) rotateX(5deg) rotateY(5deg);
  box-shadow: 0 20px 60px 0 rgba(31, 38, 135, 0.5);
}
```

---

## 🎯 Interactive Elements

### 3D Card Mouse Tracking
```typescript
const handleMouseMove = (e: React.MouseEvent) => {
  const rect = ref.current.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  x.set((e.clientX - centerX) / (rect.width / 2));
  y.set((e.clientY - centerY) / (rect.height / 2));
};

const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);
```

### Scroll Progress Bar
```typescript
const { scrollYProgress } = useScroll();

<motion.div
  className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-purple-500"
  style={{ scaleX: scrollYProgress }}
/>
```

### Infinite Scrolling Banner
```typescript
<motion.div
  animate={{ x: [0, -50 * words.length] }}
  transition={{
    x: { repeat: Infinity, duration: 40, ease: "linear" }
  }}
>
  {words.map(word => <span>{word} ◆</span>)}
</motion.div>
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  .hero-title { font-size: 3rem; }
  .skill-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Tablet */
@media (min-width: 640px) and (max-width: 1024px) {
  .hero-title { font-size: 4rem; }
  .skill-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .hero-title { font-size: 6rem; }
  .skill-grid { grid-template-columns: repeat(5, 1fr); }
}
```

---

## 🔥 Performance Tips

1. **Lazy Load Images**
```typescript
import { lazy, Suspense } from 'react';
const Component = lazy(() => import('./Component'));

<Suspense fallback={<Loading />}>
  <Component />
</Suspense>
```

2. **Optimize Animations**
```css
.animated-element {
  will-change: transform;
  transform: translateZ(0); /* GPU acceleration */
}
```

3. **Code Splitting**
```typescript
// vite.config.ts
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'react-vendor': ['react', 'react-dom'],
        'motion': ['framer-motion']
      }
    }
  }
}
```

---

## 🎨 Gradient Text Effect

```css
.gradient-text {
  background: linear-gradient(135deg, #f97316, #fb923c, #fdba74);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## 🌟 Hero Section Effects

### Animated Background Orbs
```typescript
<motion.div 
  className="absolute w-96 h-96 bg-primary-500/30 rounded-full blur-3xl"
  animate={{
    scale: [1, 1.2, 1],
    opacity: [0.3, 0.5, 0.3]
  }}
  transition={{
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut"
  }}
/>
```

### Image Gradient Overlay
```css
.hero-image::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, 
    rgba(249,115,22,0.5) 0%, 
    transparent 50%, 
    rgba(59,130,246,0.5) 100%
  );
  z-index: 1;
}
```

---

## 📊 Data Structure Templates

### Skill Object
```typescript
{
  id: 'react',
  name: 'React',
  category: 'Frontend',
  icon: '⚛️',
  proficiency: 95,
  gradient: 'from-blue-400 to-blue-600'
}
```

### Experience Object
```typescript
{
  id: 'exp1',
  company: 'Company Name',
  role: 'Frontend Developer',
  duration: 'DEC 2021 - FEB 2025',
  location: 'Remote',
  achievements: [
    'Achievement 1',
    'Achievement 2'
  ],
  technologies: ['React', 'TypeScript', 'Node.js']
}
```

---

## ✅ Deployment Checklist

- [ ] Update all personal information
- [ ] Add real professional photo
- [ ] Fill in actual skills and experience
- [ ] Add real projects
- [ ] Test on multiple devices
- [ ] Check accessibility (WCAG AA)
- [ ] Optimize images (WebP format)
- [ ] Add meta tags for SEO
- [ ] Set up analytics
- [ ] Configure domain
- [ ] Deploy to Vercel/Netlify

---

## 🚨 Common Issues & Fixes

### Backdrop Filter Not Working
```css
/* Add vendor prefix */
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
```

### Animations Laggy
```css
/* Use GPU acceleration */
transform: translateZ(0);
will-change: transform;
```

### Text Not Clipping
```css
/* Ensure proper vendor prefixes */
background-clip: text;
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
```

---

## 🎓 Key Concepts Used

1. **Framer Motion** - Smooth, declarative animations
2. **Glassmorphism** - Frosted glass UI effect
3. **3D Transforms** - Perspective and rotation effects
4. **Intersection Observer** - Scroll-triggered animations
5. **Custom Hooks** - Reusable logic (scroll, mouse tracking)
6. **Tailwind CSS** - Utility-first styling
7. **TypeScript** - Type-safe development
8. **Component Composition** - Modular, reusable components

---

**This portfolio showcases:**
✨ Modern design trends
🎭 Advanced animations
💎 Professional polish
🚀 Optimal performance
♿ Accessibility compliance

**Copy the master prompt to any AI tool (Claude, ChatGPT, etc.) and build this portfolio step-by-step!**
