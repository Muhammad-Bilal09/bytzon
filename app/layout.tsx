import './globals.css';
import Script from 'next/script';
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { contactDetails } from '@/data/contact';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bytzon.com'),
  viewport: {
    width: 'device-width',
    initialScale: 1.0,
  },
  themeColor: '#3B82F6',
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
  authors: [{ name: 'Bytzon', url: 'https://www.bytzon.com' }],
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
    url: 'https://www.bytzon.com',
    siteName: 'Bytzon',
    images: [
      {
        url: 'https://www.bytzon.com/images/logos/logo.png',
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
    images: ['https://www.bytzon.com/images/logos/logo.png'],
  },
  alternates: {
    canonical: 'https://www.bytzon.com',
    languages: {
      'en-US': 'https://www.bytzon.com',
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
        "@id": "https://www.bytzon.com/#organization",
        "name": "Bytzon LLC",
        "url": "https://www.bytzon.com",
        "logo": "https://www.bytzon.com/images/logos/logo.png",
        "description": "Bytzon provides innovative software development, web design, mobile apps, AI solutions, and technology consulting services for businesses.",
        "email": contactDetails.email,
        "telephone": contactDetails.phone,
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
          "telephone": contactDetails.phone,
          "contactType": "customer service",
          "email": contactDetails.email,
          "areaServed": "Global",
          "availableLanguage": "English"
        }
      },
      {
        "@type": "Website",
        "@id": "https://www.bytzon.com/#website",
        "url": "https://www.bytzon.com",
        "name": "Bytzon",
        "description": "Innovative Software Development & AI Solutions",
        "publisher": {
          "@id": "https://www.bytzon.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.bytzon.com/search?q={search_term_string}",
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
