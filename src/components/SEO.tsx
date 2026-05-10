import React from 'react';
import { Helmet } from 'react-helmet-async';
import { siteConfig, defaultSEO } from '../lib/seo';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  robots?: string;
  noIndex?: boolean;
  schema?: any;
  breadcrumbs?: { name: string; url: string }[];
}

export function SEO({ 
  title, 
  description, 
  canonical, 
  ogImage, 
  ogType = 'website',
  robots,
  noIndex = false,
  schema,
  breadcrumbs
}: SEOProps) {
  const seoTitle = title ? `${title} | ${siteConfig.name}` : defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoUrl = canonical || siteConfig.url;
  const seoImage = ogImage || siteConfig.ogImage;
  const seoRobots = noIndex ? 'noindex, nofollow' : (robots || 'index, follow');

  // Breadcrumb schema
  const breadcrumbSchema = breadcrumbs ? {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': crumb.name,
      'item': `${siteConfig.url}${crumb.url}`
    }))
  } : null;

  return (
    <Helmet>
      {/* ... meta tags ... */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="robots" content={seoRobots} />
      <link rel="canonical" href={seoUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:site_name" content={siteConfig.name} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      {siteConfig.twitterHandle && (
        <meta name="twitter:site" content={siteConfig.twitterHandle} />
      )}

      {/* Structured Data */}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}

      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}

      {/* Default ProfessionalService Schema if no specific schema is provided */}
      {!schema && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: siteConfig.name,
            url: siteConfig.url,
            logo: siteConfig.ogImage,
            description: siteConfig.description,
            priceRange: '€€',
            address: {
              '@type': 'PostalAddress',
              addressCountry: 'NL'
            },
            areaServed: 'NL'
          })}
        </script>
      )}
    </Helmet>
  );
}
