import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'SaaS Product Development Services | GenSols',
  description:
    'GenSols builds SaaS products end-to-end—MVP development, UX, scalable architecture, integrations, and product growth support.',
  canonical: 'https://gensols.org/services/saas-product-services',
  keywords: ['SaaS development', 'MVP development', 'product engineering', 'startup product', 'GenSols'],
  openGraphTitle: 'SaaS Product Development',
  openGraphDescription:
    'Build and scale SaaS products with GenSols product engineering services.',
  twitterTitle: 'SaaS Product Development | GenSols',
  twitterDescription:
    'MVP to scale—SaaS product engineering by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
