import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import AiServicesClient from './AiServicesClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Custom AI & Machine Learning Solutions | Bytzon Technologies',
  description: 'Unlock business growth with custom AI/ML models, NLP solutions, and predictive analytics from Bytzon. We build intelligent systems tailored to your needs.',
  canonical: 'https://www.bytzon.com/services/ai-machine-learning-solutions',
  keywords: [
    'AI solutions',
    'Machine Learning development',
    'NLP services',
    'Predictive analytics',
    'Custom AI models',
    'Bytzon AI',
    'Software development AI',
  ],
  openGraphTitle: 'Innovative AI & Machine Learning Solutions by Bytzon',
  openGraphDescription: 'From data processing to model deployment, Bytzon provides end-to-end AI services to transform your business intelligence.',
  image: 'https://www.bytzon.com/images/services/ai-ml-og.png', // Placeholder or specific OG image if available
});

export default function AiServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI & Machine Learning Solutions",
    "description": "Custom AI/ML models, NLP solutions, and predictive analytics tailored for business growth.",
    "provider": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "serviceType": "Artificial Intelligence Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AiServicesClient />
    </>
  );
}