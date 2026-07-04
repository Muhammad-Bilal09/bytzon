import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of WordPress and Shopify projects—high-performing websites and ecommerce stores with custom themes and integrations.',
  canonical: 'https://gensols.org/portfolio/wordpress-and-shopify-services',
  keywords: ['Shopify portfolio', 'WordPress portfolio', 'ecommerce projects', 'website projects', 'GenSols portfolio'],
  openGraphTitle: 'WordPress & Shopify Portfolio',
  openGraphDescription:
    'Browse WordPress and Shopify case studies built by GenSols.',
  twitterTitle: 'WordPress & Shopify Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols WordPress and Shopify projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
