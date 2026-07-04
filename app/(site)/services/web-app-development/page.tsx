import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import WebAppDevelopmentClient from './WebAppDevelopmentClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Custom Web Application Development Services | GenSols Technologies',
  description: 'Gensols offers enterprise-grade web application development. We build scalable, secure, and responsive web solutions tailored to your business goals using modern tech stacks.',
  canonical: 'https://www.gensols.org/services/web-app-development',
  keywords: [
    'Web application development',
    'Custom web solutions',
    'Enterprise web apps',
    'Full-stack development',
    'React.js developers',
    'Next.js web apps',
    'Responsive web design',
    'Gensols web services',
  ],
  openGraphTitle: 'Empower Your Business with Custom Web Apps from GenSols',
  openGraphDescription: 'Building high-performance web applications that drive digital transformation.',
  image: 'https://www.gensols.org/images/services/web-app-og.png',
});

export default function WebAppDevelopmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Web Application Development",
    "description": "Enterprise-grade web application development building scalable, secure, and responsive solutions.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "Web Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <WebAppDevelopmentClient />
    </>
  );
}