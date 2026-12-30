import React from 'react';

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function GlobalJsonLd() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BitaByte Technologies',
    url: 'https://brilliantcv.bitabyte.in/',
    logo: 'https://brilliantcv.bitabyte.in/android-chrome-512x512.png',
    brand: {
      '@type': 'Brand',
      name: 'BrilliantCV',
      slogan: 'Create Professional Resumes. Build Your Future.',
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BrilliantCV',
    url: 'https://brilliantcv.bitabyte.in/',
    publisher: {
      '@type': 'Organization',
      name: 'BitaByte Technologies',
    },
  };

  const softwareApp = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'BrilliantCV',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://brilliantcv.bitabyte.in/',
    description:
      'Create professional, ATS-friendly resumes with BrilliantCV. Build, customize and download beautiful resumes in PDF, DOCX, DOC, and JPG.',
    creator: {
      '@type': 'Organization',
      name: 'BitaByte Technologies',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Plan',
        price: '0',
        priceCurrency: 'INR',
      },
      {
        '@type': 'Offer',
        name: 'Pro Plan (Monthly)',
        price: '59',
        priceCurrency: 'INR',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApp) }}
      />
    </>
  );
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
