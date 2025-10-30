# Design Guide - The Curiosity Lab

## 🎨 Color Palette

### Primary Colors
```css
--background: #FAFAFA      /* Pale Gray - Main background */
--foreground: #2D3748      /* Charcoal - Main text */
--primary: #2C5F6F         /* Deep Teal - Primary actions, headings */
--primary-light: #E8F4F8   /* Soft Blue - Backgrounds, highlights */
--secondary: #F5F3F0       /* Warm Beige - Section backgrounds */
--accent: #B8D8E8          /* Light Blue - Accents, borders */
```

### Usage Guidelines
- **Primary (#2C5F6F)**: Use for main headings, CTAs, links, and important UI elements
- **Primary Light (#E8F4F8)**: Use for hero sections, cards, and subtle backgrounds
- **Secondary (#F5F3F0)**: Use for alternating sections and content areas
- **Accent (#B8D8E8)**: Use for decorative elements and gradients

## 📝 Typography

### Font Families
- **Headings**: Playfair Display (serif) - Elegant, sophisticated
- **Body**: Inter (sans-serif) - Clean, highly readable

### Font Sizes
```css
h1: 2.5rem - 3.75rem (40px - 60px)
h2: 1.875rem - 2.25rem (30px - 36px)
h3: 1.5rem - 1.875rem (24px - 30px)
Body: 1rem - 1.25rem (16px - 20px)
Small: 0.875rem (14px)
```

### Font Weights
- **Headings**: Bold (700)
- **Body**: Regular (400)
- **Emphasis**: Medium (500-600)

## 🎯 Design Principles

### 1. Minimalism
- Clean layouts with ample whitespace
- Focus on content over decoration
- Simple, purposeful design elements

### 2. Readability
- Line height: 1.6-1.8 for body text
- Max content width: 65-75 characters per line
- High contrast between text and background

### 3. Hierarchy
- Clear visual hierarchy using size, weight, and color
- Serif fonts for headings (authority, elegance)
- Sans-serif for body (readability, modernity)

### 4. Consistency
- Consistent spacing (multiples of 4px or 8px)
- Uniform border radius (8px for cards, 4px for buttons)
- Consistent hover states and transitions

## 🎭 Component Styles

### Buttons
```tsx
Primary: bg-primary text-white hover:bg-primary/90
Secondary: bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white
```

### Cards
```tsx
Background: bg-white
Border: border border-gray-200
Shadow: hover:shadow-lg
Transition: transition-all duration-300
Hover: hover:-translate-y-1
```

### Navigation
```tsx
Background: bg-white/80 backdrop-blur-md
Border: border-b border-gray-100
Fixed: fixed w-full z-50
```

### Forms
```tsx
Input: border border-gray-300 focus:ring-2 focus:ring-primary
Button: bg-primary text-white hover:bg-primary/90
```

## ✨ Animations

### Fade In
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Hover Effects
- Cards: `hover:-translate-y-1` + `hover:shadow-lg`
- Links: `hover:text-primary` + `transition-colors duration-200`
- Buttons: `hover:bg-primary/90` + `transition-colors duration-200`

## 📐 Spacing System

### Container Padding
```css
Mobile: px-4 (16px)
Tablet: px-6 (24px)
Desktop: px-8 (32px)
```

### Section Spacing
```css
Vertical: py-20 (80px)
Between sections: mb-16 (64px)
Between elements: mb-6 to mb-8 (24px - 32px)
```

### Grid Gaps
```css
Cards: gap-8 (32px)
Form fields: gap-6 (24px)
List items: gap-4 (16px)
```

## 🖼️ Layout Patterns

### Hero Section
- Full-width background with gradient
- Centered content, max-width 4xl
- Large heading + subtitle + CTA buttons
- Padding: pt-32 pb-20

### Content Grid
- 1 column mobile, 2-3 columns desktop
- Equal height cards with hover effects
- Consistent spacing and alignment

### Article Layout
- Max-width: 4xl (896px) for readability
- Generous line height (1.6-1.8)
- Clear typography hierarchy

## 🎨 Example Combinations

### Hero Section
```tsx
Background: bg-gradient-to-b from-primary-light to-white
Heading: text-primary font-serif font-bold
Body: text-foreground/70
```

### Card
```tsx
Container: bg-white border border-gray-200 rounded-lg
Heading: text-primary font-serif font-bold
Body: text-foreground/70
Hover: hover:shadow-lg hover:-translate-y-1
```

### Section Background
```tsx
Alternate: bg-secondary
Default: bg-white or bg-background
Accent: bg-primary-light
```

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
```

### Mobile-First Approach
- Design for mobile first
- Add complexity for larger screens
- Hide/show elements based on screen size
- Stack vertically on mobile, grid on desktop

## 🎯 Content Guidelines

### Tone & Voice
- Curious and thoughtful
- Accessible but intelligent
- Personal but professional
- Engaging and conversational

### Article Titles
- Clear and descriptive
- Intriguing but not clickbait
- 6-10 words ideal
- Use active voice

### Descriptions
- 1-2 sentences
- Focus on value/benefit
- Include keywords naturally
- End with intrigue

## 🔍 SEO Best Practices

### Meta Tags
- Title: 50-60 characters
- Description: 150-160 characters
- Include target keywords
- Unique for each page

### Content Structure
- H1: One per page (main title)
- H2: Section headings
- H3: Subsections
- Semantic HTML throughout

## ♿ Accessibility

### Color Contrast
- Text: Minimum 4.5:1 ratio
- Large text: Minimum 3:1 ratio
- Interactive elements: Clear focus states

### Navigation
- Keyboard accessible
- Screen reader friendly
- ARIA labels where needed
- Semantic HTML structure

---

This design system ensures consistency, professionalism, and a cohesive user experience across The Curiosity Lab website.
