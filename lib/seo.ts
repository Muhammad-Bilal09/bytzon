import type { Metadata } from 'next';

type BuildMetadataOptions = {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string[];
  openGraphTitle?: string;
  openGraphDescription?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  canonical,
  keywords,
  openGraphTitle,
  openGraphDescription,
  twitterTitle,
  twitterDescription,
  image = 'https://bytzon.vercel.app/images/logos/bytzon_logo.png',
}: BuildMetadataOptions): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: openGraphTitle ?? title,
      description: openGraphDescription ?? description,
      ...(canonical ? { url: canonical } : {}),
      siteName: 'Bytzon',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: openGraphTitle ?? title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle ?? openGraphTitle ?? title,
      description: twitterDescription ?? openGraphDescription ?? description,
      images: [image],
    },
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
  };
}

