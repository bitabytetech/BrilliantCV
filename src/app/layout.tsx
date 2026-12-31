import type { Metadata, Viewport } from 'next';
import React, { Suspense } from 'react';
import Script from 'next/script';
import { Plus_Jakarta_Sans, JetBrains_Mono, Merriweather } from 'next/font/google';
import { GlobalJsonLd } from '@/components/JsonLd';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { GA4_MEASUREMENT_ID, GTM_ID } from '@/utils/analytics';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
});

const merriweather = Merriweather({
  variable: '--font-serif',
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B2B59',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://brilliantcv.bitabyte.in'),
  title: {
    default: 'BrilliantCV – Free AI Resume Builder & ATS-Friendly CV Maker',
    template: '%s | BrilliantCV',
  },
  description:
    'Create professional, ATS-friendly resumes with BrilliantCV. Build, customize and download beautiful resumes using professional templates.',
  keywords: [
    'Free Resume Builder',
    'AI Resume Builder',
    'ATS-Friendly Resume',
    'Online CV Maker',
    'Professional Resume Templates',
    'Resume Creator',
  ],
  authors: [{ name: 'BitaByte Technologies' }],
  creator: 'BitaByte Technologies',
  publisher: 'BitaByte Technologies',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://brilliantcv.bitabyte.in/',
    siteName: 'BrilliantCV',
    title: 'BrilliantCV – Free AI Resume Builder & ATS-Friendly CV Maker',
    description:
      'Create professional, ATS-friendly resumes with BrilliantCV. Build, customize and download beautiful resumes using professional templates.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BrilliantCV — Create Professional Resumes. Build Your Future. A BitaByte Product.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrilliantCV – Free AI Resume Builder & ATS-Friendly CV Maker',
    description:
      'Create professional, ATS-friendly resumes with BrilliantCV. Build, customize and download beautiful resumes using professional templates.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} ${merriweather.variable} h-full antialiased`}
    >
      <head>
        <GlobalJsonLd />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_MEASUREMENT_ID}', { send_page_view: false });`}
        </Script>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
