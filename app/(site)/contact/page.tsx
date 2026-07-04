import ContactHero from '@/app/components/ContactPage/Hero';
import ContactForm from '@/app/components/ContactPage/Form';
import { buildMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'Contact Bytzon | Get a Free Quote for Your Next Software Project',
  description:
    'Ready to build your next digital product? Contact Bytzon for expert consulting in AI, web development, and mobile apps. Get a custom quote today.',
  canonical: 'https://bytzon.vercel.app/contact',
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
        "@id": "https://bytzon.vercel.app/contact/#webpage",
        "url": "https://bytzon.vercel.app/contact",
        "name": "Contact Bytzon",
        "description": "Reach out to Bytzon for software development and AI consulting inquiries.",
        "publisher": {
          "@id": "https://bytzon.vercel.app/#organization"
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://bytzon.vercel.app/#localbusiness",
        "name": "Bytzon LLC",
        "image": "https://bytzon.vercel.app/images/logos/bytzon_logo.png",
        "telephone": "+923001464412",
        "email": "contact@bytzon.vercel.app",
        "url": "https://bytzon.vercel.app/contact",
        "parentOrganization": {
          "@id": "https://bytzon.vercel.app/#organization"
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

