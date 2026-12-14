import AboutHero from '@/app/components/AboutPage/Hero';
import Stats from '@/app/components/AboutPage/Stats';
import Mission from '@/app/components/AboutPage/Mission';
import CareersContactSection from '@/app/components/AboutPage/JoinTeam';
import AboutSection from '@/app/components/AboutPage/AboutSection';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';


export const metadata = buildMetadata({
  title: 'About Bytzon | Product-Focused Software & AI Team',
  description:
    'Learn about Bytzon Technologies—our mission, values, and the expert team building innovative web, mobile, and AI solutions for global businesses.',
  canonical: 'https://www.bytzon.com/about',
  keywords: [
    'About Bytzon Technologies',
    'Elite software development team',
    'Custom AI solutions company',
    'Technology consulting firm',
    'Software engineering experts',
    'Product-centric development',
  ],
  openGraphTitle: 'About Bytzon: Shaping the Future of Technology',
  openGraphDescription:
    'Meet the Bytzon team and discover our commitment to building modern, scalable software and AI solutions.',
});

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Bytzon Technologies",
    "url": "https://www.bytzon.com/about",
    "description": "Bytzon Technologies is a premier software development company specializing in AI, web, and mobile solutions.",
    "publisher": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "mainEntity": {
      "@type": "Organization",
      "@id": "https://www.bytzon.com/#organization",
      "name": "Bytzon",
      "url": "https://www.bytzon.com"
    }
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <AboutHero />
      <Stats />
      <AboutSection />
      <Mission />
      <CareersContactSection />
    </main>
  )
}
