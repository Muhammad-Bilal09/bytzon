import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import WordPressShopifyClient from './WordPressShopifyClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Top WordPress & Shopify Development Company | GenSols Technologies',
  description: 'Gensols provides professional WordPress and Shopify development. We build custom themes, scale e-commerce stores, and optimize CMS platforms for maximum performance and ROI.',
  canonical: 'https://www.gensols.org/services/wordpress-and-shopify-services',
  keywords: [
    'WordPress development services',
    'Shopify store development',
    'Custom WordPress themes',
    'Shopify e-commerce experts',
    'WooCommerce solutions',
    'CMS development company',
    'Gensols WordPress services',
    'Shopify Plus developers',
  ],
  openGraphTitle: 'Expert WordPress & Shopify Solutions by GenSols Technologies',
  openGraphDescription: 'Building flexible and high-converting e-commerce and CMS platforms for global growth.',
  image: 'https://www.gensols.org/images/services/cms-dev-og.png',
});

export default function WordPressShopifyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "WordPress & Shopify Development",
    "description": "Professional WordPress and Shopify development building custom themes and scaling e-commerce stores.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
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