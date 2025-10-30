# Customization Checklist

Use this checklist to personalize your Curiosity Lab website.

## 🎯 Essential Customizations

### Site Identity
- [ ] Update site name in `/components/Navigation.tsx`
- [ ] Update site name in `/components/Footer.tsx`
- [ ] Update site title in `/app/layout.tsx`
- [ ] Update meta description in `/app/layout.tsx`
- [ ] Add your tagline on home page `/app/page.tsx`

### About & Bio
- [ ] Write your personal bio in `/app/about/page.tsx`
- [ ] Update mission statement in `/app/about/page.tsx`
- [ ] Customize your journey section in `/app/about/page.tsx`
- [ ] Update core values if needed in `/app/about/page.tsx`

### Contact Information
- [ ] Add your email in `/app/contact/page.tsx`
- [ ] Update location in `/app/contact/page.tsx`
- [ ] Connect contact form to service (Formspree, Netlify Forms, etc.)

### Social Media Links
- [ ] Update Twitter/X link in `/components/Footer.tsx`
- [ ] Update YouTube link in `/components/Footer.tsx`
- [ ] Update LinkedIn link in `/components/Footer.tsx`
- [ ] Update social links in `/app/contact/page.tsx`

## 📝 Content Customizations

### Articles
- [ ] Replace sample articles in `/app/articles/page.tsx`
- [ ] Update article titles and excerpts
- [ ] Update publication dates
- [ ] Update categories
- [ ] Create individual article pages (optional)

### Videos
- [ ] Replace sample videos in `/app/videos/page.tsx`
- [ ] Add real YouTube video IDs
- [ ] Update video descriptions
- [ ] Update view counts and dates

### Podcast
- [ ] Replace sample episodes in `/app/podcast/page.tsx`
- [ ] Add Spotify embed links
- [ ] Add Apple Podcasts links
- [ ] Update episode descriptions
- [ ] Add RSS feed link

### Resources
- [ ] Update book recommendations in `/app/resources/page.tsx`
- [ ] Update course recommendations
- [ ] Update research papers
- [ ] Add your own favorite resources

### Home Page
- [ ] Update featured articles in `/app/page.tsx`
- [ ] Update featured video
- [ ] Update featured podcast episode
- [ ] Customize hero section text

## 🎨 Design Customizations

### Colors (Optional)
- [ ] Update color palette in `/app/globals.css`
- [ ] Test color contrast for accessibility
- [ ] Update hover states if needed

### Fonts (Optional)
- [ ] Change fonts in `/app/layout.tsx`
- [ ] Update font variables in `/app/globals.css`
- [ ] Test readability on different devices

### Images (Optional)
- [ ] Add profile photo to `/app/about/page.tsx`
- [ ] Add favicon to `/app/favicon.ico`
- [ ] Add og:image for social sharing
- [ ] Add article thumbnails

## 🔌 Integrations

### Newsletter
- [ ] Choose email service (Mailchimp, ConvertKit, Substack)
- [ ] Update form action in `/components/Newsletter.tsx`
- [ ] Test signup flow
- [ ] Add confirmation message

### Analytics
- [ ] Set up Google Analytics (optional)
- [ ] Add tracking code to `/app/layout.tsx`
- [ ] Set up Plausible or other privacy-friendly analytics (optional)

### Comments (Optional)
- [ ] Choose comment system (Disqus, Giscus, etc.)
- [ ] Add to article pages
- [ ] Configure moderation

### Search (Optional)
- [ ] Implement search functionality
- [ ] Add search bar to navigation
- [ ] Index content for search

## 🚀 Pre-Launch Checklist

### Testing
- [ ] Test all navigation links
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Test form submissions
- [ ] Check for broken links
- [ ] Verify all images load
- [ ] Test newsletter signup
- [ ] Test contact form

### SEO
- [ ] Verify meta tags on all pages
- [ ] Add alt text to images
- [ ] Create sitemap.xml (Next.js can auto-generate)
- [ ] Create robots.txt
- [ ] Test with Google Search Console
- [ ] Add structured data (optional)

### Performance
- [ ] Run Lighthouse audit
- [ ] Optimize images
- [ ] Check page load times
- [ ] Test on slow connections
- [ ] Verify mobile performance

### Accessibility
- [ ] Test keyboard navigation
- [ ] Check color contrast
- [ ] Add ARIA labels where needed
- [ ] Test with screen reader
- [ ] Verify focus states

## 🌐 Deployment

### Pre-Deployment
- [ ] Run `npm run build` locally
- [ ] Fix any build errors
- [ ] Test production build locally
- [ ] Update README with your info

### Deploy
- [ ] Push code to GitHub
- [ ] Connect to Vercel or Netlify
- [ ] Configure build settings
- [ ] Deploy to production
- [ ] Test live site

### Post-Deployment
- [ ] Set up custom domain (optional)
- [ ] Configure SSL certificate
- [ ] Set up redirects if needed
- [ ] Submit to Google Search Console
- [ ] Share on social media

## 📊 Post-Launch

### Content
- [ ] Create content calendar
- [ ] Write first real article
- [ ] Record first video
- [ ] Publish first podcast episode
- [ ] Share newsletter

### Marketing
- [ ] Announce launch on social media
- [ ] Share with email list
- [ ] Submit to directories
- [ ] Engage with community
- [ ] Guest post opportunities

### Maintenance
- [ ] Set up backup system
- [ ] Monitor analytics
- [ ] Update content regularly
- [ ] Respond to comments/messages
- [ ] Keep dependencies updated

## 🎯 Optional Enhancements

### Features to Add Later
- [ ] Dark mode toggle
- [ ] Search functionality
- [ ] Related articles
- [ ] Reading progress bar
- [ ] Share buttons
- [ ] Print styles
- [ ] RSS feed
- [ ] Sitemap
- [ ] 404 page
- [ ] Loading states

### Content Enhancements
- [ ] Add author bio to articles
- [ ] Add estimated reading time
- [ ] Add table of contents
- [ ] Add code syntax highlighting
- [ ] Add image galleries
- [ ] Add video transcripts
- [ ] Add podcast transcripts

### Advanced Features
- [ ] Implement CMS (Contentful, Sanity)
- [ ] Add authentication
- [ ] Add member-only content
- [ ] Add course platform
- [ ] Add booking system
- [ ] Add e-commerce

## ✅ Quick Wins (Do These First!)

1. **Update site name and tagline** (5 min)
2. **Add your social media links** (5 min)
3. **Write your About page** (30 min)
4. **Replace sample articles with your titles** (15 min)
5. **Update contact information** (5 min)
6. **Deploy to Vercel** (10 min)

**Total time to launch**: ~1-2 hours

---

## 📝 Notes

Use this space to track your progress or add custom notes:

```
Started: _______________
Completed: _______________

Custom modifications:
- 
- 
- 

Issues encountered:
- 
- 
- 

Future ideas:
- 
- 
- 
```

---

**Remember**: Don't aim for perfection on day one. Launch with the essentials, then iterate and improve over time. Your content matters more than perfect design! 🚀
