import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'SaaS Product Development Services | Bytzon',
  description:
    'Bytzon builds SaaS products end-to-end—MVP development, UX, scalable architecture, integrations, and product growth support.',
  canonical: 'https://bytzon.com/services/saas-product-services',
  keywords: ['SaaS development', 'MVP development', 'product engineering', 'startup product', 'Bytzon'],
  openGraphTitle: 'SaaS Product Development',
  openGraphDescription:
    'Build and scale SaaS products with Bytzon product engineering services.',
  twitterTitle: 'SaaS Product Development | Bytzon',
  twitterDescription:
    'MVP to scale—SaaS product engineering by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
