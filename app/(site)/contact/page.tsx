import ContactHero from '@/app/components/ContactPage/Hero';
import ContactForm from '@/app/components/ContactPage/Form';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import { contactDetails } from '@/data/contact';

export const metadata = buildMetadata({
  title: 'Contact Bytzon | Get a Free Quote for Your Next Software Project',
  description:
    'Ready to build your next digital product? Contact Bytzon for expert consulting in AI, web development, and mobile apps. Get a custom quote today.',
  canonical: 'https://www.bytzon.com/contact',
  keywords: [
    'contact Bytzon',
    'software project inquiry',
    'get a tech quote',
    'hire software developers',
    'AI consulting services',
    'product development partnership',
  ],
  openGraphTitle: 'Start Your Digital Journey with Bytzon',
  openGraphDescription:
    'Tell us about your technical requirements and our experts will provide a strategic roadmap and quote.',
});

export default function Contact() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.bytzon.com/contact/#webpage",
        "url": "https://www.bytzon.com/contact",
        "name": "Contact Bytzon",
        "description": "Reach out to Bytzon for software development and AI consulting inquiries.",
        "publisher": {
          "@id": "https://www.bytzon.com/#organization"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.bytzon.com/#localbusiness",
        "name": "Bytzon LLC",
        "image": "https://www.bytzon.com/images/logos/logo.png",
        "telephone": contactDetails.phone,
        "email": contactDetails.email,
        "url": "https://www.bytzon.com/contact",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "30 N Gould St",
          "addressLocality": "Sheridan",
          "addressRegion": "WY",
          "postalCode": "82801",
          "addressCountry": "US"
        },
        "parentOrganization": {
          "@id": "https://www.bytzon.com/#organization"
        }
      }
    ]
  };

  return (
    <main>
      <JsonLd data={jsonLd} />
      <ContactHero />
      <ContactForm />
    </main>
  )
}
