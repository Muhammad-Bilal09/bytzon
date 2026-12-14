import ServicesHero from '@/app/components/ServicesPage/Hero';
import ServiceProcess from '@/app/components/ServicesPage/Process';
import ServicesCTA from '@/app/components/ServicesPage/CTA';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';
import TechStackSection from '@/app/components/ServicesPage/stackSection';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import ServicesGrid from '@/app/components/ServicesPage/ServicesGrid';
import { services } from '@/data/services';

export const metadata = buildMetadata({
  title: 'Bytzon Services | Web, Mobile, AI & Product Engineering',
  description:
    'Explore Bytzon services: web development, mobile apps, UI/UX, AI/ML, cloud solutions, IT staffing, and product consulting.',
  canonical: 'https://www.bytzon.com/services',
  keywords: [
    'software development services',
    'web development services',
    'mobile app development services',
    'AI development services',
    'product engineering',
  ],
  openGraphTitle: 'Bytzon Services',
  openGraphDescription:
    'Web, mobile, AI, and product engineering services to help you build and scale.',
});

export default function Services() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Bytzon Services",
    "url": "https://www.bytzon.com/services",
    "description": "Explore Bytzon services including Web Development, Mobile Apps, AI/ML, and more.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": services.map((service, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://www.bytzon.com/services/${service.slug}`,
        "name": service.name,
      }))
    }
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <ServicesHero />
      <ServicesGrid />
      <ProjectsSection />
      <TechStackSection />
      <ServiceProcess />
      <ServicesCTA />
    </main>
  )
}
