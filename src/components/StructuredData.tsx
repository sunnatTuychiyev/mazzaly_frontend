import React from "react";

interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * BreadcrumbSchema Component
 * Renders JSON-LD breadcrumb structured data for search engines
 * Helps with navigation in search results
 */
export const BreadcrumbSchema: React.FC<{ items: BreadcrumbItem[] }> = ({
  items,
}) => {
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

/**
 * OrganizationSchema Component
 * Renders JSON-LD organization structured data
 * Helps search engines understand your organization
 */
export const OrganizationSchema: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mazzaly",
    url: "https://mazzaly.uz",
    logo: "https://mazzaly.uz/logo.png",
    description:
      "Healthy recipes and nutrition consultation platform with thousands of recipes and certified nutrition experts",
    sameAs: [
      "https://twitter.com/panjiyevdev",
      "https://instagram.com/mazzaly",
      "https://facebook.com/mazzaly",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      url: "https://mazzaly.uz",
    },
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

/**
 * WebsiteSchema Component
 * Renders JSON-LD website structured data
 * Helps search engines understand your website's search functionality
 */
export const WebsiteSchema: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://mazzaly.uz",
    name: "Mazzaly - Healthy Recipes & Nutrition",
    description: "Discover healthy recipes and connect with nutrition experts",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://mazzaly.uz/?search={search_term_string}",
      },
      query_input: "required name=search_term_string",
    },
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

/**
 * LocalBusinessSchema Component
 * Renders JSON-LD local business structured data
 * Helpful for local SEO if applicable
 */
export const LocalBusinessSchema: React.FC<{
  name?: string;
  description?: string;
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  phone?: string;
  email?: string;
}> = ({
  name = "Mazzaly",
  description = "Nutrition and Recipe Platform",
  address,
  phone,
  email,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    image: "https://mazzaly.uz/logo.png",
    description,
    url: "https://mazzaly.uz",
    telephone: phone,
    email,
    ...(address && { address }),
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

/**
 * FAQSchema Component
 * Renders JSON-LD FAQ structured data
 * Shows FAQ in search results
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQSchema: React.FC<{ items: FAQItem[] }> = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

/**
 * VideoSchema Component
 * Renders JSON-LD video structured data
 * Helps search engines index and understand videos
 */
export interface VideoProps {
  name: string;
  description: string;
  thumbnailUrl: string[];
  uploadDate: string;
  duration: string;
  contentUrl?: string;
  embedUrl?: string;
}

export const VideoSchema: React.FC<VideoProps> = ({
  name,
  description,
  thumbnailUrl,
  uploadDate,
  duration,
  contentUrl,
  embedUrl,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    uploadDate,
    duration,
    ...(contentUrl && { contentUrl }),
    ...(embedUrl && { embedUrl }),
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};

/**
 * ArticleSchema Component
 * Renders JSON-LD article structured data
 * Useful for blog posts and article pages
 */
export interface ArticleProps {
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author?: {
    name: string;
    url?: string;
  };
  publisher?: {
    name: string;
    logo: string;
  };
}

export const ArticleSchema: React.FC<ArticleProps> = ({
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author,
  publisher,
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    ...(image && { image }),
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
    ...(author && { author }),
    ...(publisher && { publisher }),
  };

  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
};
