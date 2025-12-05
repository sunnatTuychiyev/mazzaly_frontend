import { useEffect } from "react";

export interface SEOConfig {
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
  const baseUrl = "https://mazzaly.uz";

  const structuredData = config.structuredData || {
    "@context": "https://schema.org",
    "@type": config.type === "recipe" ? "Recipe" : "WebPage",
    name: config.title,
    description: config.description,
    image: config.image || `${baseUrl}/og-image.jpg`,
    url: config.url || baseUrl,
  };

  useEffect(() => {
    // Update meta tags in document head
    const updateMetaTag = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const updatePropertyTag = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // Update basic meta tags
    document.title = fullTitle;
    updateMetaTag("description", config.description);
    if (config.keywords) {
      updateMetaTag("keywords", config.keywords.join(", "));
    }
    updateMetaTag("author", config.author || "Mazzaly");

    // Update Open Graph tags
    updatePropertyTag("og:title", fullTitle);
    updatePropertyTag("og:description", config.description);
    updatePropertyTag(
      "og:image",
      config.image || `${baseUrl}/og-image.jpg`
    );
    updatePropertyTag("og:url", config.url || baseUrl);
    updatePropertyTag("og:type", "website");
    updatePropertyTag("og:site_name", "Mazzaly");

    // Update Twitter tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", fullTitle);
    updateMetaTag("twitter:description", config.description);
    updateMetaTag(
      "twitter:image",
      config.image || `${baseUrl}/og-image.jpg`
    );
    updateMetaTag("twitter:site", "@panjiyevdev");

    // Update canonical URL
    if (config.canonicalUrl) {
      let canonicalLink = document.querySelector("link[rel='canonical']");
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", config.canonicalUrl);
    }

    // Update robots meta
    if (config.noindex) {
      updateMetaTag("robots", "noindex, nofollow");
    } else if (config.nofollow) {
      updateMetaTag("robots", "index, nofollow");
    }

    // Update structured data
    let scriptElement = document.querySelector(
      'script[type="application/ld+json"]'
    );
    if (!scriptElement) {
      scriptElement = document.createElement("script");
      scriptElement.setAttribute("type", "application/ld+json");
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(structuredData);
  }, [config, fullTitle, structuredData]);
};
