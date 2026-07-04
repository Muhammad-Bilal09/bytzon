import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import DigitalMarketingClient from './DigitalMarketingClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Results-Driven Digital Marketing Services | GenSols Technologies',
  description: 'Boost your online presence with GenSols digital marketing services. Expert SEO, SMM, PPC, and content strategy designed to drive growth and ROI.',
  canonical: 'https://www.gensols.org/services/digital-marketing',
  keywords: [
    'Digital marketing services',
    'SEO optimization',
    'Social media marketing',
    'PPC management',
    'Content strategy',
    'B2B marketing',
    'Online growth experts',
    'Gensols marketing',
  ],
  openGraphTitle: 'Drive Growth with Digital Marketing Solutions by GenSols',
  openGraphDescription: 'Strategic digital marketing to help your brand stand out and convert in a competitive digital world.',
  image: 'https://www.gensols.org/images/services/digital-marketing-og.png',
});

export default function DigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Marketing Services",
    "description": "Expert SEO, SMM, PPC, and content strategy designed to drive growth and ROI.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "Digital Marketing",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <DigitalMarketingClient />
    </>
  );
}
