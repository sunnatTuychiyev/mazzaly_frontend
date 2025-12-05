# SEO Quick Reference Guide

## 🚀 Quick Start Checklist

### After Implementation

- [ ] Test with Google PageSpeed Insights: https://pagespeed.web.dev/
- [ ] Validate markup with Schema Validator: https://validator.schema.org/
- [ ] Test mobile-friendliness: https://search.google.com/test/mobile-friendly
- [ ] Verify robots.txt: https://mazzaly.uz/robots.txt
- [ ] Check sitemap: https://mazzaly.uz/sitemap.xml

### Setup Search Engine Tools

- [ ] Google Search Console: https://search.google.com/search-console
- [ ] Bing Webmaster Tools: https://www.bing.com/webmasters
- [ ] Google Analytics 4 (add to index.html)
- [ ] Google Tag Manager (optional)

---

## 📝 Files Reference

| File                                | Purpose                               | Status     |
| ----------------------------------- | ------------------------------------- | ---------- |
| `src/hooks/useSEO.ts`               | Main SEO hook for meta tag management | ✅ Ready   |
| `src/components/StructuredData.tsx` | Reusable structured data components   | ✅ Ready   |
| `index.html`                        | Base HTML with meta tags              | ✅ Updated |
| `public/robots.txt`                 | Search engine crawl directives        | ✅ Updated |
| `public/sitemap.xml`                | XML sitemap for discovery             | ✅ Ready   |

---

## 💡 How to Use useSEO Hook

```tsx
import { useSEO } from "@/hooks/useSEO";

export const MyPage = () => {
  // Add at component top level
  useSEO({
    title: "Page Title",
    description: "Page description",
    keywords: ["keyword1", "keyword2"],
    image: "https://mazzaly.uz/image.jpg",
    url: "https://mazzaly.uz/page",
    canonicalUrl: "https://mazzaly.uz/page",
    type: "website",
    // Optional: Add structured data
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      // ... your schema
    },
  });

  return <div>{/* content */}</div>;
};
```

---

## 🔍 SEO Configuration Examples

### Home Page

```typescript
useSEO({
  title: "Healthy Recipes & Meal Planning",
  description: "Discover thousands of healthy recipes...",
  keywords: ["recipes", "meal planning", "nutrition"],
  type: "website",
  url: "https://mazzaly.uz/",
});
```

### Recipe Page (Dynamic)

```typescript
useSEO({
  title: recipe.title,
  description: recipe.description,
  keywords: [recipe.title, ...recipe.categories],
  image: recipe.image,
  url: `https://mazzaly.uz/recipe/${id}`,
  type: "recipe",
  structuredData: {
    "@context": "https://schema.org/",
    "@type": "Recipe",
    name: recipe.title,
    image: recipe.image,
    recipeIngredient: recipe.ingredients?.map((i) => i.name),
    // ... more fields
  },
});
```

### Profile Page

```typescript
useSEO({
  title: `${expert.name} - ${expert.specialization}`,
  description: `Connect with ${expert.name}...`,
  image: expert.photo,
  url: `https://mazzaly.uz/expert/${id}`,
  type: "website",
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: expert.name,
    image: expert.photo,
    // ... more fields
  },
});
```

---

## 📊 SEO Hook Parameters

```typescript
interface SEOConfig {
  title: string; // Page title (max 60 chars)
  description: string; // Meta description (max 160 chars)
  keywords?: string[]; // Keywords array (3-5 recommended)
  image?: string; // OG/Twitter image URL
  url?: string; // Page URL
  type?: "website" | "article" | "recipe"; // Page type
  author?: string; // Author name
  canonicalUrl?: string; // Canonical URL
  structuredData?: any; // JSON-LD schema object
  noindex?: boolean; // Prevent indexing
  nofollow?: boolean; // Prevent following links
}
```

---

## 🏗️ Structured Data Components

### BreadcrumbSchema

```tsx
<BreadcrumbSchema
  items={[
    { name: "Home", url: "https://mazzaly.uz/" },
    { name: "Recipes", url: "https://mazzaly.uz/recipes" },
  ]}
/>
```

### OrganizationSchema

```tsx
<OrganizationSchema />
```

### FAQSchema

```tsx
<FAQSchema
  items={[
    {
      question: "What is Mazzaly?",
      answer: "Mazzaly is a recipe and nutrition platform...",
    },
  ]}
/>
```

### ArticleSchema

```tsx
<ArticleSchema
  headline="Article Title"
  description="Article description"
  datePublished="2025-12-05"
  author={{ name: "Author Name" }}
/>
```

### VideoSchema

```tsx
<VideoSchema
  name="Video Title"
  description="Video description"
  thumbnailUrl={["https://example.com/image.jpg"]}
  uploadDate="2025-12-05"
  duration="PT5M"
  embedUrl="https://example.com/video"
/>
```

---

## ✅ SEO Best Practices

### Title Tags (60 characters max)

- ✅ Include main keyword at start
- ✅ Include brand name
- ✅ Example: "Healthy Recipes & Meal Planning | Mazzaly"
- ❌ Don't: Keyword stuffing or all CAPS

### Meta Descriptions (160 characters max)

- ✅ Include main keyword naturally
- ✅ Include call-to-action
- ✅ Be descriptive and unique
- ❌ Don't: Duplicate descriptions across pages

### Keywords (3-5 per page)

- ✅ Use long-tail keywords
- ✅ Include natural variations
- ✅ Match user intent
- ❌ Don't: Use unrelated keywords

### Heading Structure

- ✅ One H1 per page
- ✅ Logical hierarchy: H1 → H2 → H3
- ✅ Include keywords in headings
- ❌ Don't: Skip heading levels

### Images

- ✅ Use descriptive alt text
- ✅ Compress images for speed
- ✅ Use modern formats (WebP)
- ❌ Don't: Use generic alt text

### Internal Linking

- ✅ Link to relevant pages
- ✅ Use descriptive anchor text
- ✅ Maintain logical structure
- ❌ Don't: Over-link or use "click here"

---

## 🔧 Common SEO Updates

### Adding a New Page

1. Create page component
2. Add `useSEO` hook with proper config
3. Update sitemap if not dynamic
4. Test with validators
5. Submit to Google Search Console

### Updating Existing Page

1. Improve title/description
2. Add/update structured data
3. Resubmit to Search Console
4. Monitor rankings

### Fixing SEO Issues

1. Check Search Console for errors
2. Fix crawl errors (404s, redirects)
3. Fix indexation issues (blocked resources)
4. Improve Core Web Vitals

---

## 📈 Monitoring & Analytics

### Google Search Console

- Check: Index coverage
- Monitor: Core Web Vitals
- Review: Ranking keywords
- Analyze: Click-through rates

### Google Analytics 4

- Track: Organic traffic
- Analyze: User behavior
- Monitor: Conversions
- Review: Traffic sources

### Tools

- Google PageSpeed Insights
- GTmetrix
- SEMrush
- Ahrefs
- Moz

---

## 🚫 Common SEO Mistakes to Avoid

- ❌ Keyword stuffing
- ❌ Duplicate content
- ❌ Poor mobile experience
- ❌ Slow page speed
- ❌ Missing alt text
- ❌ Broken links
- ❌ Unclear heading structure
- ❌ Poor content quality
- ❌ Not submitting sitemap
- ❌ Ignoring user signals

---

## 💰 ROI of SEO Implementation

### Short-term (1-3 months)

- Setup complete
- Site indexed
- First rankings appearing
- Traffic starting to grow

### Medium-term (3-6 months)

- Visible rankings improvements
- Steady organic traffic increase
- Lower bounce rate
- Better user engagement

### Long-term (6-12 months)

- Established rankings
- Consistent organic traffic
- Brand visibility growth
- ROI positive

---

## 📞 Support & Resources

### Documentation

- SEO_IMPLEMENTATION_GUIDE.md - Detailed guide
- SEO_IMPLEMENTATION_COMPLETE.md - Completion summary
- This file - Quick reference

### External Resources

- Google Search Central: https://developers.google.com/search
- Schema.org: https://schema.org
- Moz SEO Guide: https://moz.com/learn/seo
- WebAIM: https://webaim.org/

### Tools Used

- React hooks for dynamic tags
- JSON-LD for structured data
- XML sitemap for discovery
- Meta tags for social sharing

---

**Last Updated**: December 5, 2025
**Version**: 1.0
**Status**: ✅ Complete & Ready to Use
