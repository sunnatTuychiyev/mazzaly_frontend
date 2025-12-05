# SEO Implementation Guide for Mazzaly Recipe App

## Current Status Analysis

Your project is a **React + TypeScript + Vite** application with multiple pages (recipes, experts, meal planner, etc.). Currently, you have:

- ✅ Basic meta tags in HTML
- ❌ No dynamic meta tags per page
- ❌ No sitemap
- ❌ No robots.txt optimization
- ❌ No structured data (Schema.org/JSON-LD)
- ❌ No Open Graph optimization for social sharing
- ❌ No canonical tags
- ❌ Limited heading hierarchy (H1, H2, H3)
- ❌ No alt text strategy for images

---

## Step-by-Step Implementation Plan

### 1. **Install SEO Libraries** (Priority: HIGH)

```bash
bun add react-helmet-async
```

**Why:** `react-helmet-async` allows you to manage document head (meta tags, title) dynamically from any React component.

---

### 2. **Setup Helmet in App.tsx** (Priority: HIGH)

Replace the current App.tsx setup:

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
// ... other imports

const queryClient = new QueryClient();

const App = () => {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TranslationProvider>
          <TooltipProvider>
            <BrowserRouter>{/* Routes */}</BrowserRouter>
          </TooltipProvider>
        </TranslationProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
};

export default App;
```

---

### 3. **Create SEO Utility Hook** (Priority: HIGH)

Create `src/hooks/useSEO.ts`:

```typescript
import { Helmet } from "react-helmet-async";

interface SEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article" | "recipe";
  author?: string;
  datePublished?: string;
  dateModified?: string;
  canonicalUrl?: string;
  structuredData?: any;
  noindex?: boolean;
  nofollow?: boolean;
}

export const useSEO = (config: SEOConfig) => {
  const fullTitle = `${config.title} | Mazzaly`;
  const baseUrl = "https://mazzaly.uz"; // Update with your domain

  const structuredData = config.structuredData || {
    "@context": "https://schema.org",
    "@type": config.type === "recipe" ? "Recipe" : "WebPage",
    name: config.title,
    description: config.description,
    image: config.image || `${baseUrl}/og-image.jpg`,
    url: config.url || baseUrl,
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={config.description} />
      {config.keywords && (
        <meta name="keywords" content={config.keywords.join(", ")} />
      )}
      <meta name="author" content={config.author || "Mazzaly"} />

      {/* Canonical URL */}
      {config.canonicalUrl && (
        <link rel="canonical" href={config.canonicalUrl} />
      )}

      {/* Robots Meta */}
      {config.noindex && <meta name="robots" content="noindex, nofollow" />}
      {config.nofollow && !config.noindex && (
        <meta name="robots" content="index, nofollow" />
      )}

      {/* Open Graph (Facebook, LinkedIn) */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={config.description} />
      <meta
        property="og:image"
        content={config.image || `${baseUrl}/og-image.jpg`}
      />
      <meta property="og:url" content={config.url || baseUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Mazzaly" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={config.description} />
      <meta
        name="twitter:image"
        content={config.image || `${baseUrl}/og-image.jpg`}
      />
      <meta name="twitter:site" content="@panjiyevdev" />

      {/* Structured Data (JSON-LD) */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Viewport & Mobile */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="theme-color" content="#ffffff" />
    </Helmet>
  );
};
```

---

### 4. **Create Sitemap** (Priority: HIGH)

Create `public/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Home Page -->
  <url>
    <loc>https://mazzaly.uz/</loc>
    <lastmod>2025-12-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Main Pages -->
  <url>
    <loc>https://mazzaly.uz/search-by-ingredients</loc>
    <lastmod>2025-12-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <url>
    <loc>https://mazzaly.uz/nutrition-experts</loc>
    <lastmod>2025-12-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>

  <!-- Recipe Pages (dynamic - update programmatically) -->
  <!-- Example entries -->
  <url>
    <loc>https://mazzaly.uz/recipe/1</loc>
    <lastmod>2025-12-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Exclude authenticated-only routes -->
  <!-- /shopping-list, /planner, /dashboard, /chat are behind authentication -->
</urlset>
```

---

### 5. **Optimize robots.txt** (Priority: HIGH)

Replace `public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /login
Disallow: /shopping-list
Disallow: /dashboard
Disallow: /planner
Disallow: /chat

Sitemap: https://mazzaly.uz/sitemap.xml

# Prevent indexing of protected routes
User-agent: *
Disallow: /consultation-request/*
Disallow: /plan-detail/*
```

---

### 6. **Add SEO to Each Page** (Priority: HIGH)

#### Example: `src/pages/Index.tsx`

```tsx
import { useSEO } from "@/hooks/useSEO";

export default function Index() {
  useSEO({
    title: "Healthy Recipes & Meal Planning",
    description:
      "Discover thousands of healthy recipes, plan your meals, and get nutritionist consultation with Mazzaly.",
    keywords: ["recipes", "meal planning", "nutrition", "healthy eating"],
    image: "https://mazzaly.uz/images/home-hero.jpg",
    url: "https://mazzaly.uz/",
    canonicalUrl: "https://mazzaly.uz/",
  });

  return (
    <div>
      <h1>Welcome to Mazzaly - Your Recipe & Nutrition Hub</h1>
      {/* Rest of component */}
    </div>
  );
}
```

#### Example: `src/pages/RecipePage.tsx`

```tsx
import { useSEO } from "@/hooks/useSEO";
import { useParams } from "react-router-dom";

export default function RecipePage() {
  const { id } = useParams();
  const recipe = useRecipe(id); // Your hook to fetch recipe

  useSEO({
    title: recipe?.name || "Recipe",
    description: recipe?.description || "View this delicious recipe",
    keywords: recipe?.tags || ["recipe", "cooking"],
    image: recipe?.imageUrl,
    url: `https://mazzaly.uz/recipe/${id}`,
    canonicalUrl: `https://mazzaly.uz/recipe/${id}`,
    type: "recipe",
    structuredData: {
      "@context": "https://schema.org/",
      "@type": "Recipe",
      name: recipe?.name,
      description: recipe?.description,
      image: recipe?.imageUrl,
      recipeIngredient: recipe?.ingredients?.map((ing) => ing.name),
      recipeInstructions: recipe?.instructions?.map((inst, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        text: inst,
      })),
      prepTime: recipe?.prepTime,
      cookTime: recipe?.cookTime,
      totalTime: recipe?.totalTime,
      recipeYield: recipe?.servings,
      calories: recipe?.calories,
    },
  });

  return (
    <article>
      <h1>{recipe?.name}</h1>
      {/* Rest of recipe details */}
    </article>
  );
}
```

---

### 7. **Update index.html** (Priority: MEDIUM)

Enhance your `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Primary Meta Tags -->
    <title>Mazzaly - Healthy Recipes, Meal Planning & Nutrition Experts</title>
    <meta
      name="title"
      content="Mazzaly - Healthy Recipes, Meal Planning & Nutrition Experts"
    />
    <meta
      name="description"
      content="Discover 10,000+ healthy recipes, personalized meal plans, and connect with certified nutrition experts. Start your healthy journey today."
    />
    <meta
      name="keywords"
      content="recipes, meal planning, nutrition, healthy eating, diet plans, cooking"
    />
    <meta name="author" content="Mazzaly" />
    <meta name="theme-color" content="#ffffff" />

    <!-- Canonical URL -->
    <link rel="canonical" href="https://mazzaly.uz/" />

    <!-- Robots -->
    <meta
      name="robots"
      content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    />
    <meta
      name="googlebot"
      content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://mazzaly.uz/" />
    <meta
      property="og:title"
      content="Mazzaly - Healthy Recipes, Meal Planning & Nutrition Experts"
    />
    <meta
      property="og:description"
      content="Discover 10,000+ healthy recipes, personalized meal plans, and connect with certified nutrition experts."
    />
    <meta property="og:image" content="https://mazzaly.uz/og-image.jpg" />
    <meta property="og:site_name" content="Mazzaly" />
    <meta property="og:locale" content="en_US" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="https://mazzaly.uz/" />
    <meta
      name="twitter:title"
      content="Mazzaly - Healthy Recipes, Meal Planning & Nutrition Experts"
    />
    <meta
      name="twitter:description"
      content="Discover 10,000+ healthy recipes, personalized meal plans, and connect with certified nutrition experts."
    />
    <meta name="twitter:image" content="https://mazzaly.uz/og-image.jpg" />
    <meta name="twitter:creator" content="@panjiyevdev" />

    <!-- Mobile -->
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta
      name="apple-mobile-web-app-status-bar-style"
      content="black-translucent"
    />
    <meta name="apple-mobile-web-app-title" content="Mazzaly" />
    <link rel="apple-touch-icon" href="./public/favicon.png" />

    <!-- Icons -->
    <link rel="icon" type="image/png" href="./public/favicon.png" />

    <!-- Preconnect to external resources -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="preconnect" href="https://api.mazzaly.uz" />
    <link rel="dns-prefetch" href="https://cdn.gpteng.co" />

    <!-- Preload critical resources -->
    <link
      rel="preload"
      as="script"
      href="https://telegram.org/js/telegram-web-app.js"
    />
  </head>

  <body>
    <div id="root"></div>

    <!-- Telegram WebApp SDK -->
    <script src="https://telegram.org/js/telegram-web-app.js"></script>

    <!-- IMPORTANT: DO NOT REMOVE THIS SCRIPT TAG OR THIS VERY COMMENT! -->
    <script src="https://cdn.gpteng.co/gptengineer.js" type="module"></script>

    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### 8. **Add Image Optimization** (Priority: MEDIUM)

Create `src/components/SEOImage.tsx`:

```tsx
interface SEOImageProps {
  src: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  className?: string;
}

export const SEOImage = ({
  src,
  alt,
  title,
  width,
  height,
  loading = "lazy",
  className,
}: SEOImageProps) => {
  return (
    <img
      src={src}
      alt={alt}
      title={title || alt}
      width={width}
      height={height}
      loading={loading}
      className={className}
    />
  );
};
```

**Usage:**

```tsx
<SEOImage
  src="recipe-image.jpg"
  alt="Delicious Greek Salad with Feta Cheese"
  title="Greek Salad Recipe"
/>
```

---

### 9. **Create robots.txt for Dynamic Routes** (Priority: MEDIUM)

Generate dynamic sitemap for recipes and experts. Create `src/utils/sitemapGenerator.ts`:

```typescript
import axios from "axios";

export async function generateRecipeSitemap() {
  try {
    const recipes = await axios.get("/api/recipes?limit=10000");
    const recipeUrls = recipes.data.map((recipe: any) => ({
      loc: `https://mazzaly.uz/recipe/${recipe.id}`,
      lastmod: recipe.updatedAt,
      changefreq: "monthly",
      priority: "0.8",
    }));

    const experts = await axios.get("/api/experts?limit=5000");
    const expertUrls = experts.data.map((expert: any) => ({
      loc: `https://mazzaly.uz/expert/${expert.id}`,
      lastmod: expert.updatedAt,
      changefreq: "weekly",
      priority: "0.7",
    }));

    return [...recipeUrls, ...expertUrls];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return [];
  }
}
```

---

### 10. **Add Structured Data Components** (Priority: MEDIUM)

Create `src/components/StructuredData.tsx`:

```tsx
interface BreadcrumbItem {
  name: string;
  url: string;
}

export const BreadcrumbSchema = ({ items }: { items: BreadcrumbItem[] }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

export const OrganizationSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mazzaly",
    url: "https://mazzaly.uz",
    logo: "https://mazzaly.uz/logo.png",
    description: "Healthy recipes and nutrition consultation platform",
    sameAs: [
      "https://twitter.com/panjiyevdev",
      "https://instagram.com/mazzaly",
      "https://facebook.com/mazzaly",
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};
```

---

### 11. **Performance Optimization** (Priority: MEDIUM)

Update `vite.config.ts` for better SEO performance:

```typescript
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // ... existing config
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(
    Boolean
  ),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 1000,
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Remove console logs in production
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return id
              .toString()
              .split("node_modules/")[1]
              .split("/")[0]
              .toString();
          }
        },
      },
    },
  },
}));
```

---

### 12. **Heading Hierarchy** (Priority: MEDIUM)

Every page should follow proper heading hierarchy:

- One `<h1>` per page (main topic)
- `<h2>` for major sections
- `<h3>` for subsections
- Proper semantic HTML

**Bad Example:**

```tsx
<h1>Home</h1>
<h3>Recipe Section</h3>  // Skipped H2!
```

**Good Example:**

```tsx
<h1>Discover Healthy Recipes</h1>
<h2>Popular Recipes</h2>
<h3>Vegetarian Options</h3>
```

---

### 13. **Create 404 Page with SEO** (Priority: MEDIUM)

Update `src/pages/NotFound.tsx`:

```tsx
import { useSEO } from "@/hooks/useSEO";

export default function NotFound() {
  useSEO({
    title: "Page Not Found",
    description: "The page you're looking for doesn't exist.",
    noindex: true,
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
    </div>
  );
}
```

---

### 14. **Google Search Console & Analytics Setup** (Priority: MEDIUM)

1. **Add to `index.html`:**

```html
<!-- Google Search Console -->
<meta name="google-site-verification" content="YOUR_VERIFICATION_CODE" />

<!-- Google Analytics 4 -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "YOUR_GA_ID", {
    page_path: window.location.pathname,
  });
</script>
```

---

### 15. **Mobile-Friendly Testing Checklist** (Priority: LOW)

- ✅ Viewport meta tag (already present)
- ✅ Mobile app icons
- ✅ Touch-friendly buttons (48px minimum)
- ✅ No horizontal scrolling
- ✅ Readable font sizes (16px minimum)
- ✅ Proper spacing for mobile

---

## Summary of Tasks

### **Phase 1 (Week 1) - Critical**

- [ ] Install `react-helmet-async`
- [ ] Create `useSEO` hook
- [ ] Setup Helmet in App.tsx
- [ ] Update index.html with proper meta tags
- [ ] Create/update robots.txt
- [ ] Create sitemap.xml

### **Phase 2 (Week 2) - Important**

- [ ] Add SEO to home page (Index.tsx)
- [ ] Add SEO to recipe pages
- [ ] Add SEO to expert pages
- [ ] Add SEO to other main pages
- [ ] Create BreadcrumbSchema component

### **Phase 3 (Week 3) - Enhancement**

- [ ] Implement image optimization
- [ ] Add structured data for recipes
- [ ] Setup Google Analytics
- [ ] Setup Google Search Console
- [ ] Create dynamic sitemap generation

### **Phase 4 (Ongoing) - Maintenance**

- [ ] Monitor ranking with Google Search Console
- [ ] Analyze traffic with Google Analytics
- [ ] Update content regularly
- [ ] Fix crawl errors
- [ ] Improve Core Web Vitals

---

## Key SEO Metrics to Monitor

1. **Crawlability**: Can Google crawl your site?
2. **Indexability**: Are pages being indexed?
3. **Core Web Vitals**: LCP, FID, CLS
4. **Mobile Friendliness**: Mobile usability
5. **Security**: HTTPS (ensure enabled)
6. **Structured Data**: Rich snippets
7. **User Experience**: Click-through rate, bounce rate

---

## Tools to Use

- **Google Search Console**: https://search.google.com/search-console
- **Google PageSpeed Insights**: https://pagespeed.web.dev/
- **Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly
- **Schema Markup Validator**: https://validator.schema.org/
- **Bing Webmaster Tools**: https://www.bing.com/webmasters
- **Lighthouse**: Built into Chrome DevTools

---

## Next Steps

1. Start with Phase 1 tasks
2. Test with Google Search Console
3. Monitor performance with analytics
4. Iterate based on data
