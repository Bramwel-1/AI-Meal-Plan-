# Quick Start Guide - The Curiosity Lab

## 🚀 Get Your Website Running in 5 Minutes

### Step 1: Start the Development Server

```bash
cd curiosity-lab
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website!

### Step 2: Customize Your Content

#### Update Site Title & Description
Edit `/app/layout.tsx`:
```tsx
export const metadata: Metadata = {
  title: "Your Name | Psychology & Curiosity",
  description: "Your custom description here",
};
```

#### Change Site Name
Edit `/components/Navigation.tsx` and `/components/Footer.tsx`:
```tsx
<span className="text-2xl font-serif font-bold text-primary">
  Your Site Name
</span>
```

### Step 3: Add Your Articles

Edit `/app/articles/page.tsx` and update the `articles` array:

```tsx
const articles = [
  {
    title: "Your Article Title",
    excerpt: "Brief description of your article...",
    date: "Nov 1, 2025",
    readTime: "5 min read",
    slug: "your-article-slug",
    category: "Psychology",
  },
  // Add more articles...
];
```

### Step 4: Update About Page

Edit `/app/about/page.tsx` to tell your story:
- Replace the profile section with your bio
- Update the mission statement
- Customize your journey section

### Step 5: Add Social Media Links

Update social links in `/components/Footer.tsx`:

```tsx
<a href="https://twitter.com/yourusername" ...>
<a href="https://youtube.com/@yourchannel" ...>
<a href="https://linkedin.com/in/yourprofile" ...>
```

## 📝 Adding Real Content

### Embed YouTube Videos

In `/app/videos/page.tsx`, replace the placeholder:

```tsx
<iframe
  className="w-full aspect-video rounded-lg"
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
  title="Video title"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>
```

### Embed Spotify Podcast

In `/app/podcast/page.tsx`, add:

```tsx
<iframe
  style={{ borderRadius: '12px' }}
  src="https://open.spotify.com/embed/episode/YOUR_EPISODE_ID"
  width="100%"
  height="232"
  frameBorder="0"
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  loading="lazy"
/>
```

### Connect Newsletter Form

Update `/components/Newsletter.tsx` to connect to your email service:

#### Mailchimp Example:
```tsx
<form
  action="https://yourdomain.us1.list-manage.com/subscribe/post?u=YOUR_USER_ID&id=YOUR_LIST_ID"
  method="post"
>
  <input type="email" name="EMAIL" ... />
  <button type="submit">Subscribe</button>
</form>
```

#### ConvertKit Example:
```tsx
<form
  action="https://app.convertkit.com/forms/YOUR_FORM_ID/subscriptions"
  method="post"
>
  <input type="email" name="email_address" ... />
  <button type="submit">Subscribe</button>
</form>
```

### Update Contact Form

Edit `/app/contact/page.tsx` to connect to a form service:

**Options:**
- Formspree: `<form action="https://formspree.io/f/YOUR_FORM_ID">`
- Netlify Forms: Add `data-netlify="true"` attribute
- Custom API endpoint

## 🎨 Customizing Design

### Change Colors

Edit `/app/globals.css`:

```css
:root {
  --background: #FAFAFA;    /* Your background color */
  --foreground: #2D3748;    /* Your text color */
  --primary: #2C5F6F;       /* Your brand color */
  --primary-light: #E8F4F8; /* Light version */
  --secondary: #F5F3F0;     /* Secondary background */
  --accent: #B8D8E8;        /* Accent color */
}
```

### Change Fonts

Edit `/app/layout.tsx`:

```tsx
import { Your_Font, Another_Font } from "next/font/google";

const yourFont = Your_Font({
  variable: "--font-your-font",
  subsets: ["latin"],
});
```

Browse fonts at [Google Fonts](https://fonts.google.com/)

## 📱 Testing Your Site

### Check Responsiveness
1. Open DevTools (F12)
2. Click device toolbar icon
3. Test on different screen sizes

### Test Navigation
- Click all menu items
- Test mobile menu
- Verify all links work

### Verify Forms
- Test newsletter signup
- Test contact form
- Check validation

## 🌐 Deploy Your Website

### Deploy to Vercel (Recommended)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy"

Your site will be live in ~2 minutes! 🎉

### Deploy to Netlify

1. Push code to GitHub (same as above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Click "Deploy"

## 🔧 Common Customizations

### Add a Blog Post Page

Create `/app/articles/[slug]/page.tsx`:

```tsx
export default function ArticlePage({ params }: { params: { slug: string } }) {
  return (
    <main>
      <h1>Article: {params.slug}</h1>
      {/* Your article content */}
    </main>
  );
}
```

### Add Google Analytics

1. Get your GA4 tracking ID
2. Create `/app/components/Analytics.tsx`:

```tsx
import Script from 'next/script';

export default function Analytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'YOUR_GA_ID');
        `}
      </Script>
    </>
  );
}
```

3. Add to `/app/layout.tsx`:
```tsx
import Analytics from '@/components/Analytics';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### Add Dark Mode

Install next-themes:
```bash
npm install next-themes
```

Create theme toggle component and update colors for dark mode.

## 📚 Next Steps

1. ✅ Customize content (articles, about, contact)
2. ✅ Add your social media links
3. ✅ Connect newsletter form
4. ✅ Embed real videos and podcasts
5. ✅ Test on mobile devices
6. ✅ Deploy to Vercel/Netlify
7. ✅ Set up custom domain
8. ✅ Add analytics
9. ✅ Share with the world!

## 🆘 Need Help?

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Styling Not Working
- Check Tailwind classes are correct
- Verify globals.css is imported
- Clear browser cache

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vercel Deployment Guide](https://vercel.com/docs)

---

**You're all set!** Start customizing and make this website your own. 🚀

Questions? Check the main README.md or DESIGN_GUIDE.md for more details.
