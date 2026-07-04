import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Services | GenSols',
  description:
    'Launch and scale with GenSols WordPress and Shopify services—store setup, custom themes, performance optimization, and integrations.',
  canonical: 'https://gensols.org/services/wordpress-and-shopify-services',
  keywords: ['Shopify development', 'WordPress development', 'ecommerce development', 'theme customization', 'GenSols'],
  openGraphTitle: 'WordPress & Shopify Services',
  openGraphDescription:
    'High-performing websites and ecommerce stores built by GenSols.',
  twitterTitle: 'WordPress & Shopify | GenSols',
  twitterDescription:
    'WordPress and Shopify development services by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
