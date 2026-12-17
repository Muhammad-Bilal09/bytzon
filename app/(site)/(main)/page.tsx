import Banner from '@/app/components/Banner/index';
import Aboutus from '@/app/components/Aboutus/index';
import Dedicated from '@/app/components/Dedicated/index';
import Digital from '@/app/components/Digital/index';
import Beliefs from '@/app/components/Beliefs/index';
import Wework from '@/app/components/Wework/index';
import Ourteam from '@/app/components/Ourteam/index';
import Featured from '@/app/components/Featured/index';
import Manage from '@/app/components/Manage/index';
import FAQ from '@/app/components/FAQ/index';
import Articles from '@/app/components/Articles/index';
import Joinus from '@/app/components/Joinus/index';
import Insta from '@/app/components/Insta/index';
import ScrollVideoSection from '@/app/components/Scroll/ScrollVideoSection';
import ServicesHero from '@/app/components/ServicesPage/Hero';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { contactDetails } from '@/data/contact';
import GrowthServices from '@/app/components/GrowthServices';

export const metadata = buildMetadata({
  title: 'Bytzon | Multi-Service Software Development & AI Company',
  description:
    'Bytzon delivers expert custom software development, AI solutions, web applications, and mobile apps. We help startups and enterprises launch innovative digital products.',
  canonical: 'https://www.bytzon.com',
  keywords: [
    'Bytzon',
    'Custom software development company',
    'Enterprise AI solutions company',
    'Full-stack web development',
    'Mobile app development experts',
    'Digital transformation consulting',
    'Startup product development',
    'Offshore software engineering',
  ],
  openGraphTitle: 'Bytzon: Engineering High-Impact Digital Products',
  openGraphDescription:
    'From AI integration to scalable web and mobile apps, Bytzon is your partner for digital innovation and growth.',
  image: 'https://www.bytzon.com/images/logos/logo.png',
});

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.bytzon.com/#webpage",
        "url": "https://www.bytzon.com",
        "name": "Bytzon - Software Development & AI Solutions",
        "description": "Bytzon builds modern web apps, mobile apps, AI solutions, and digital products for startups and enterprises.",
        "isPartOf": {
          "@id": "https://www.bytzon.com/#website"
        },
        "about": {
          "@id": "https://www.bytzon.com/#organization"
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.bytzon.com"
            }
          ]
        }
      },
      {
        "@type": "ProfessionalService",
        "name": "Bytzon LLC",
        "image": "https://www.bytzon.com/images/logos/logo.png",
        "@id": "https://www.bytzon.com/#organization",
        "url": "https://www.bytzon.com",
        "telephone": contactDetails.phone,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "30 N Gould St",
          "addressLocality": "Sheridan",
          "addressRegion": "WY",
          "postalCode": "82801",
          "addressCountry": "US"
        },
        "priceRange": "$$",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        }
      }
    ]
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Banner />
      {/* <Aboutus /> */}
      <ServicesHero headingTag="h2" />
      <GrowthServices />
      {/* <ScrollVideoSection /> */}
      {/* <Dedicated /> */}
      <Digital />
      {/* <Beliefs /> */}
      {/* <Wework /> */}
      {/* <Ourteam /> */}
      {/* <Featured /> */}
      {/* <Manage /> */}
      <Articles />
      {/* Client testimonials stay hidden until their attribution details are verified. */}
      <FAQ />
      <Joinus />
      {/* <Insta /> */}
    </>
  );
}
