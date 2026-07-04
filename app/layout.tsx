import './globals.css';
import Script from 'next/script';
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#3B82F6',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://bytzon.vercel.app'),
  icons: {
    icon: '/favicon.ico',
  },
  title: {
    default: 'Custom Software Development Company | Bytzon',
    template: '%s | Bytzon',
  },
  description: 'Bytzon is a custom software development company specializing in enterprise AI, web, and mobile app solutions for global businesses.',
  keywords: [
    'Custom Software Development Company',
    'Enterprise AI Solutions Company',
    'Web Application Development Services',
    'Professional Mobile App Development',
    'Blockchain Development Firm',
    'IT Staffing Solutions',
    'Digital Transformation Consulting',
    'Full-Stack Development Experts',
    'Bytzon',
    'Software Engineering Outsourcing',
    'Startup Product Development'
  ],
  authors: [{ name: 'Bytzon', url: 'https://bytzon.vercel.app' }],
  creator: 'Bytzon',
  publisher: 'Bytzon',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Custom Software Development Company | Bytzon',
    description: 'Bytzon delivers custom software development, AI integration, and scalable digital solutions for startups and enterprises.',
    url: 'https://bytzon.vercel.app',
    siteName: 'Bytzon',
    images: [
      {
        url: 'https://bytzon.vercel.app/images/logos/bytzon_logo.png',
        width: 1200,
        height: 630,
        alt: 'Bytzon - Software Development & AI Company',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bytzon LLC - Software Development & AI Solutions',
    description: 'Bytzon provides innovative software development, web design, mobile apps, AI solutions, and technology consulting services for businesses.',
    creator: '@bytzon',
    images: ['https://bytzon.vercel.app/images/logos/bytzon_logo.png'],
  },
  alternates: {
    canonical: 'https://bytzon.vercel.app',
    languages: {
      'en-US': 'https://bytzon.vercel.app',
    },
  },
  verification: {
    google: 'verification_token',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://bytzon.vercel.app/#organization",
        "name": "Bytzon LLC",
        "url": "https://bytzon.vercel.app",
        "logo": "https://bytzon.vercel.app/images/logos/bytzon_logo.png",
        "description": "Bytzon provides innovative software development, web design, mobile apps, AI solutions, and technology consulting services for businesses.",
        "email": "contact@bytzon.com",
        "telephone": "+1-406-2299588",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "30 N Gould St 39672",
          "addressLocality": "Sheridan",
          "addressRegion": "WY",
          "postalCode": "82801",
          "addressCountry": "US"
        },
        "sameAs": [
          "https://www.facebook.com/profile.php?id=61560008387397",
          "https://www.linkedin.com/company/bytzon",
          "https://www.instagram.com/bytzon.tech"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-406-2299588",
          "contactType": "customer service",
          "email": "contact@bytzon.com",
          "areaServed": "Global",
          "availableLanguage": "English"
        }
      },
      {
        "@type": "Website",
        "@id": "https://bytzon.vercel.app/#website",
        "url": "https://bytzon.vercel.app",
        "name": "Bytzon",
        "description": "Innovative Software Development & AI Solutions",
        "publisher": {
          "@id": "https://bytzon.vercel.app/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://bytzon.vercel.app/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-0RJM0Y0N09`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0RJM0Y0N09');
          `}
        </Script>
        <JsonLd data={jsonLd} />
        {children}
      </body>
    </html>
  )
}
