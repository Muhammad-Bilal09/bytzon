import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import SaasProductClient from './SaasProductClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Custom SaaS Application Development Services | GenSols Technologies',
  description: 'Gensols specializes in custom SaaS development, building scalable multi-tenant platforms, cloud-native solutions, and subscription-based software for global businesses.',
  canonical: 'https://www.gensols.org/services/saas-product-services',
  keywords: [
    'SaaS development services',
    'Custom SaaS application',
    'Cloud-native software',
    'Multi-tenant architecture',
    'SaaS MVP development',
    'Subscription software builder',
    'Gensols SaaS solutions',
    'Enterprise SaaS platforms',
  ],
  openGraphTitle: 'Scale Your Business with Expert SaaS Development by GenSols',
  openGraphDescription: 'Building high-performance, scalable SaaS products that power modern businesses.',
  image: 'https://www.gensols.org/images/services/saas-dev-og.png',
});

export default function SaasProductPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "SaaS Product Development",
    "description": "Custom SaaS development, building scalable multi-tenant platforms and cloud-native solutions.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "SaaS Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SaasProductClient />
    </>
  );
}