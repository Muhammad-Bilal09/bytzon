import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import ITStaffingClient from './ITStaffingClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Global IT Staffing & Dedicated Developer Teams',
  description: 'Scale your workforce with Bytzon IT staffing solutions. We provide technical staffing support, staff augmentation, and dedicated teams for your projects.',
  canonical: 'https://www.bytzon.com/services/it-staffing-services',
  keywords: [
    'IT staffing services',
    'Dedicated developer teams',
    'Staff augmentation',
    'Hire remote developers',
    'Tech recruitment company',
    'Software engineering staffing',
    'Bytzon IT staffing',
    'Global talent acquisition',
  ],
  openGraphTitle: 'Empower Your Business with Top IT Talent from Bytzon',
  openGraphDescription: 'Bridge the talent gap with our flexible IT staffing and team augmentation services.',
  image: 'https://www.bytzon.com/images/logos/logo.png',
});

export default function ITStaffingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "IT Staffing Services",
    "description": "Pre-vetted developers, staff augmentation, and dedicated teams for tech projects.",
    "provider": {
      "@id": "https://www.bytzon.com/#organization"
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