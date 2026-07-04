import { TermsConditionintroductoryParagraphs, TermsConditionsections } from "@/constent/constent";
import { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Terms & Conditions | Bytzon',
  description: 'Read our terms and conditions for using Bytzon services and products.',
  canonical: 'https://www.bytzon.com/terms-conditions',
  keywords: [
    'Bytzon terms of service',
    'software agreement',
    'technological services terms',
    'service conditions',
  ],
});

export default function TermsConditions() {

  const renderContent = (content: any) => {
    if (typeof content === 'string') {
      return <p className="text-gray-700 mb-4">{content}</p>;
    }

    if (Array.isArray(content)) {
      return content.map((item, index) => {
        if (typeof item === 'string') {
          return <p key={index} className="text-gray-700 mb-4">{item}</p>;
        }

        if (Array.isArray(item)) {
          return (
            <ul key={index} className="list-disc list-inside text-gray-700 mb-4">
              {item.map((listItem, listIndex) => (
                <li key={listIndex} className="mb-1">{listItem}</li>
              ))}
            </ul>
          );
        }

        return null;
      });
    }

    return null;
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms & Conditions",
    "description": "Terms & Conditions for Bytzon LLC",
    "url": "https://www.bytzon.com/terms-conditions",
    "publisher": {
      "@id": "https://www.bytzon.com/#organization"
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <JsonLd data={jsonLd} />
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Terms & Conditions</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            Last updated: November 18, 2025
          </p>

          {TermsConditionintroductoryParagraphs.map((paragraph, index) => (
            <p key={index} className="text-gray-700 mb-6">
              {paragraph}
            </p>
          ))}

          {TermsConditionsections.map((section, index) => (
            <section key={index} className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">{section.title}</h2>
              {renderContent(section.content)}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}