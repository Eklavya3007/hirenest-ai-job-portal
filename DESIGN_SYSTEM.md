# HireNest Design System

## Premium AI SaaS Landing Page - Complete Redesign

### Design Philosophy
A luxurious, modern, premium AI SaaS interface inspired by **Vercel**, **Linear**, **Perplexity AI**, and **Cursor AI**. The design emphasizes:
- Clean minimalist aesthetic
- Dark navy (#020617) base with vibrant gradients
- Glassmorphism with backdrop blur effects
- Glowing neon accents
- Smooth Framer Motion animations
- Professional visual hierarchy
- High contrast and readability

---

## Color System

### Primary Colors
- **Background**: `oklch(0.08 0.01 260)` - Deep dark navy
- **Primary**: `oklch(0.60 0.25 280)` - Vibrant indigo-purple
- **Secondary**: `oklch(0.65 0.20 200)` - Cyan accent
- **Accent**: `oklch(0.70 0.30 270)` - Purple-cyan glow

### Supporting Colors
- **Foreground**: `oklch(0.95 0.01 260)` - Near white text
- **Muted**: `oklch(0.25 0.01 260)` - Subtle gray
- **Muted Foreground**: `oklch(0.65 0.01 260)` - Medium gray text

### Effects
- **Glowing shadows**: `shadow-lg shadow-primary/30` → `shadow-primary/50` on hover
- **Border opacity**: 20-30% opacity for subtle glass effect
- **Glassmorphism**: `backdrop-blur-xl` with transparent cards

---

## Typography

### Font Hierarchy
- **Display (Hero)**: 6-7xl bold with gradient text
- **Headings**: 4-5xl bold with gradient accents
- **Body**: lg (18px) for main content
- **Labels**: sm font-medium for badges and UI elements

### Gradient Text
Used for hero headings and CTAs:
```
bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent
```

---

## Components

### Glass Cards
Glassmorphism cards with:
- Transparent background with 10% opacity
- Subtle border with 20% opacity
- Backdrop blur effect
- Hover effects that increase opacity and glow

```css
bg-gradient-to-br from-primary/10 via-accent/5 to-transparent
border border-primary/20 hover:border-primary/40
backdrop-blur-xl
```

### Premium Buttons
Gradient buttons with glowing shadows:
- Background: `bg-gradient-to-r from-primary to-accent`
- Shadow: `shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50`
- Animation: `whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}`

### Animated Gradients
Floating gradient orbs in background:
- Multiple overlapping circles with blur
- Continuous animation loops (15-25 second duration)
- Staggered delays for depth effect
- Scale and opacity animations

---

## Animations

### Framer Motion Variants

**Container Stagger**:
```tsx
containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}
```

**Item Fade-Slide**:
```tsx
itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
}
```

**Hover Lift**:
```tsx
whileHover={{ y: -5, scale: 1.02 }}
```

### Background Animations
- Infinite loops (15-25 second duration)
- Smooth easing curves
- Staggered delays for layered effect
- Floating and scaling motions

---

## Sections

### Navigation
- Fixed sticky positioning
- Glassmorphic background
- Gradient logo text
- Animated entrance on load

### Hero Section
- Large gradient heading with secondary text highlight
- AI dashboard illustration (right side)
- Dual CTA buttons
- Floating animated illustration
- Social proof badges

### Features Grid
- 3-column responsive grid
- Glassmorphism cards with icon
- Hover effects (lift, border glow)
- Animated bottom accent line
- Staggered entrance animation

### CTA Section
- Large gradient card container
- Multiple CTA buttons
- Glowing border animation
- Centered content
- Premium spacing

### Footer
- Light text on dark background
- Subtle border top
- Minimal copyright info

---

## Responsive Design

### Breakpoints
- **sm**: 640px - Mobile tablet
- **md**: 768px - Tablet
- **lg**: 1024px - Desktop

### Mobile Optimizations
- Single column layouts
- Larger touch targets
- Simplified animations (reduced complexity)
- Full-width cards
- Flexible navigation

---

## Component Hierarchy

```
app/
├── page.tsx (Landing page orchestrator)
├── components/
│   ├── animated-gradient-bg.tsx (Background effect)
│   ├── landing-nav.tsx (Navigation)
│   ├── landing-hero.tsx (Hero section)
│   ├── landing-features.tsx (Features grid)
│   └── landing-cta.tsx (CTA section)
└── globals.css (Design tokens & theme)
```

---

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy (h1, h2, h3)
- Color contrast meets WCAG AA standards
- Focus states on interactive elements
- Reduced motion support via CSS media queries
- Alt text on images
- ARIA labels where needed

---

## Performance

- CSS Grid for layouts (not JavaScript)
- Hardware-accelerated transforms
- Optimized animation frame rates
- Lazy loading for images
- Optimized media queries
- Minimal JavaScript bundle

---

## Brand Colors

| Element | Color | Usage |
|---------|-------|-------|
| Primary Button | Indigo-Purple | Main CTA, highlights |
| Secondary Button | Cyan | Alternative CTA |
| Accent | Purple-Cyan Glow | Effects, highlights |
| Background | Dark Navy | Base layer |
| Text | Off-white | Primary text |
| Borders | Subtle | Glassmorphism effect |

---

## Design References

This design system draws inspiration from:
- **Vercel**: Clean, minimalist, dark mode
- **Linear**: Premium glassmorphism, gradient accents
- **Perplexity AI**: Vibrant gradients, modern animations
- **Cursor AI**: Sophisticated dark theme, glowing effects

---

## Future Enhancements

- Dark/Light mode toggle
- Animated SVG illustrations
- Interactive demo section
- Testimonials carousel
- Pricing comparison table
- Video hero section
- More complex animation sequences
- Parallax scrolling effects
