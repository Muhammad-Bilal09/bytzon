import ServicesHero from '@/app/components/ServicesPage/Hero';
import ServiceProcess from '@/app/components/ServicesPage/Process';
import ServicesCTA from '@/app/components/ServicesPage/CTA';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';
import TechStackSection from '@/app/components/ServicesPage/stackSection';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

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
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "url": "https://www.bytzon.com/services/web-app-development", "name": "Web App Development" },
        { "@type": "ListItem", "position": 2, "url": "https://www.bytzon.com/services/mobile-app-development", "name": "Mobile App Development" },
        { "@type": "ListItem", "position": 3, "url": "https://www.bytzon.com/services/ai-machine-learning-solutions", "name": "AI & ML Solutions" },
        { "@type": "ListItem", "position": 4, "url": "https://www.bytzon.com/services/blockchain-development", "name": "Blockchain Development" },
        { "@type": "ListItem", "position": 5, "url": "https://www.bytzon.com/services/digital-marketing", "name": "Digital Marketing" },
        { "@type": "ListItem", "position": 6, "url": "https://www.bytzon.com/services/game-development", "name": "Game Development" }
      ]
    }
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <ServicesHero />
      <ProjectsSection />
      <TechStackSection />
      <ServiceProcess />
      <ServicesCTA />
    </main>
  )
}

