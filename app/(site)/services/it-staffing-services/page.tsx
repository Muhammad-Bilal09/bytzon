import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import ITStaffingClient from './ITStaffingClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Global IT Staffing & Dedicated Developer Teams | GenSols Technologies',
  description: 'Scale your workforce with Gensols IT staffing solutions. We provide pre-vetted developers, staff augmentation, and dedicated teams to propel your tech projects.',
  canonical: 'https://www.gensols.org/services/it-staffing-services',
  keywords: [
    'IT staffing services',
    'Dedicated developer teams',
    'Staff augmentation',
    'Hire remote developers',
    'Tech recruitment company',
    'Software engineering staffing',
    'Gensols IT staffing',
    'Global talent acquisition',
  ],
  openGraphTitle: 'Empower Your Business with Top IT Talent from GenSols',
  openGraphDescription: 'Bridge the talent gap with our flexible IT staffing and team augmentation services.',
  image: 'https://www.gensols.org/images/services/it-staffing-og.png',
});

export default function ITStaffingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "IT Staffing Services",
    "description": "Pre-vetted developers, staff augmentation, and dedicated teams for tech projects.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "IT Staffing",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ITStaffingClient />
    </>
  );
}