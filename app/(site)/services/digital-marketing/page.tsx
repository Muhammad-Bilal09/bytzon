import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import DigitalMarketingClient from './DigitalMarketingClient';
import JsonLd from '@/components/JsonLd';
import GrowthServiceContent from '@/app/components/ServicesPage/GrowthServiceContent';
import { services } from '@/data/services';

const digitalMarketing = services.find((service) => service.slug === 'digital-marketing');

export const metadata: Metadata = buildMetadata({
  title: 'Digital Marketing Services | SEO, Paid Media & Growth | Bytzon',
  description: 'Coordinate SEO, paid media, social, and content with a measurable digital marketing plan from Bytzon.',
  canonical: 'https://www.bytzon.com/services/digital-marketing',
  keywords: [
    'Digital marketing services',
    'SEO optimization',
    'Social media marketing',
    'PPC management',
    'Content strategy',
    'B2B marketing',
    'Online growth experts',
    'Bytzon marketing',
  ],
  openGraphTitle: 'Digital Marketing Services | Bytzon',
  openGraphDescription: 'Strategic digital marketing to help your brand reach and convert the right audience.',
  image: 'https://www.bytzon.com/images/logos/logo.png',
});

export default function DigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Marketing Services",
    "description": "SEO, paid media, and growth strategies designed around measurable business goals.",
    "provider": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "serviceType": "Digital Marketing",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <DigitalMarketingClient />
      {digitalMarketing?.growthDetails && (
        <GrowthServiceContent
          serviceName={digitalMarketing.name}
          details={digitalMarketing.growthDetails}
        />
      )}
    </>
  );
}
