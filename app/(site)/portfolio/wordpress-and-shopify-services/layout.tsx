import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of WordPress and Shopify projects—high-performing websites and ecommerce stores with custom themes and integrations.',
  canonical: 'https://bytzon.com/portfolio/wordpress-and-shopify-services',
  keywords: ['Shopify portfolio', 'WordPress portfolio', 'ecommerce projects', 'website projects', 'Bytzon portfolio'],
  openGraphTitle: 'WordPress & Shopify Portfolio',
  openGraphDescription:
    'Browse WordPress and Shopify case studies built by Bytzon.',
  twitterTitle: 'WordPress & Shopify Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon WordPress and Shopify projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
