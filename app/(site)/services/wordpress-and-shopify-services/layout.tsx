import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Services',
  description:
    'Launch and scale with Bytzon WordPress and Shopify services—store setup, custom themes, performance optimization, and integrations.',
  canonical: 'https://www.bytzon.com/services/wordpress-and-shopify-services',
  keywords: ['Shopify development', 'WordPress development', 'ecommerce development', 'theme customization', 'Bytzon'],
  openGraphTitle: 'WordPress & Shopify Services',
  openGraphDescription:
    'High-performing websites and ecommerce stores built by Bytzon.',
  twitterTitle: 'WordPress & Shopify',
  twitterDescription:
    'WordPress and Shopify development services by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
