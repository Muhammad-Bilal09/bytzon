import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import WordPressShopifyClient from './WordPressShopifyClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Development Services',
  description: 'Bytzon provides professional WordPress and Shopify development. We build custom themes, scale e-commerce stores, and optimize CMS platforms for performance and conversion.',
  canonical: 'https://www.bytzon.com/services/wordpress-and-shopify-services',
  keywords: [
    'WordPress development services',
    'Shopify store development',
    'Custom WordPress themes',
    'Shopify e-commerce experts',
    'WooCommerce solutions',
    'CMS development company',
    'Bytzon WordPress services',
    'Shopify Plus developers',
  ],
  openGraphTitle: 'Expert WordPress & Shopify Solutions by Bytzon',
  openGraphDescription: 'Building flexible and high-converting e-commerce and CMS platforms for global growth.',
  image: 'https://www.bytzon.com/images/logos/logo.png',
});

export default function WordPressShopifyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "WordPress & Shopify Development",
    "description": "Professional WordPress and Shopify development building custom themes and scaling e-commerce stores.",
    "provider": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "serviceType": "CMS & E-commerce Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <WordPressShopifyClient />
    </>
  );
}