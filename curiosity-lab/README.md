# The Curiosity Lab

A beautiful, minimalist personal website for exploring psychology, curiosity, and self-discovery. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Design Features

- **Clean, Modern Aesthetic**: Calm color palette with soft blues, warm beiges, and elegant typography
- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body text
- **Responsive Design**: Mobile-first approach, works beautifully on all devices
- **Smooth Animations**: Subtle fade-in effects and hover transitions
- **SEO Optimized**: Proper metadata and semantic HTML structure

## 🎯 Core Sections

1. **Home Page** - Welcoming hero section with featured content (articles, videos, podcasts)
2. **Articles** - Blog posts and essays on behavioral psychology and human behavior
3. **Videos** - Video content with YouTube/Vimeo embed support
4. **Podcast** - Audio episodes with player placeholders for Spotify, Apple Podcasts
5. **About** - Personal introduction and mission statement
6. **Resources** - Curated books, courses, and research papers
7. **Contact** - Contact form and social media links

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd curiosity-lab
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
curiosity-lab/
├── app/
│   ├── about/          # About page
│   ├── articles/       # Articles/blog page
│   ├── contact/        # Contact page
│   ├── podcast/        # Podcast page
│   ├── resources/      # Resources page
│   ├── videos/         # Videos page
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles and custom colors
├── components/
│   ├── Navigation.tsx  # Header navigation
│   ├── Footer.tsx      # Footer with social links
│   └── Newsletter.tsx  # Newsletter signup form
└── public/             # Static assets
```

## 🎨 Color Palette

- **Background**: `#FAFAFA` (Pale Gray)
- **Foreground**: `#2D3748` (Charcoal)
- **Primary**: `#2C5F6F` (Deep Teal)
- **Primary Light**: `#E8F4F8` (Soft Blue)
- **Secondary**: `#F5F3F0` (Warm Beige)
- **Accent**: `#B8D8E8` (Light Blue)

## 🔧 Customization

### Adding Your Content

1. **Articles**: Edit the `articles` array in `/app/articles/page.tsx`
2. **Videos**: Update the `videos` array in `/app/videos/page.tsx`
3. **Podcast Episodes**: Modify the `episodes` array in `/app/podcast/page.tsx`
4. **Resources**: Update book/course lists in `/app/resources/page.tsx`

### Embedding Real Content

#### YouTube Videos
Replace the placeholder in `/app/videos/page.tsx` with:
```tsx
<iframe
  className="w-full aspect-video"
  src="https://www.youtube.com/embed/VIDEO_ID"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>
```

#### Spotify Podcast
Add to `/app/podcast/page.tsx`:
```tsx
<iframe
  src="https://open.spotify.com/embed/episode/EPISODE_ID"
  width="100%"
  height="232"
  frameBorder="0"
  allow="encrypted-media"
/>
```

### Connecting Newsletter Form

Update `/components/Newsletter.tsx` to connect to your email service:
- Mailchimp
- ConvertKit
- Substack
- Custom API endpoint

### Social Media Links

Update social links in:
- `/components/Footer.tsx`
- `/app/contact/page.tsx`

## 📝 Sample Content Ideas

### Article Topics
- "The Hidden Architecture of Habits"
- "Why Curiosity is Your Superpower"
- "The Psychology of First Impressions"
- "Emotional Intelligence: Beyond the Buzzword"
- "Mind Hacking: Rewiring Your Thought Patterns"

### Video Topics
- "The Science of Persuasion"
- "Why We Procrastinate (And How to Stop)"
- "The Zeigarnik Effect Explained"
- "Understanding Cognitive Biases"

### Podcast Episodes
- "The Curiosity Paradox"
- "Understanding Cognitive Biases"
- "The Art of Self-Awareness"
- "Flow States and Peak Performance"

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project to Vercel
3. Deploy automatically

### Other Platforms
- Netlify
- AWS Amplify
- Railway
- Render

## 📚 Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Fonts**: Google Fonts (Inter, Playfair Display)
- **Icons**: SVG icons (no external dependencies)

## 🎯 Features to Add

- [ ] Blog post markdown support (MDX)
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Comments system (Disqus, Giscus)
- [ ] Analytics (Google Analytics, Plausible)
- [ ] RSS feed
- [ ] Share buttons for social media
- [ ] Reading progress indicator
- [ ] Related articles suggestions

## 📄 License

This project is open source and available for personal use.

## 🤝 Contributing

Feel free to customize this template for your own psychology/curiosity website!

---

Built with ❤️ for curious minds exploring human behavior and psychology.
