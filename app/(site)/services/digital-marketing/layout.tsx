import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Digital Marketing Services',
  description:
    'Grow with Bytzon digital marketing services—SEO, paid ads, social media, content strategy, and performance marketing.',
  canonical: 'https://www.bytzon.com/services/digital-marketing',
  keywords: ['digital marketing', 'SEO services', 'paid ads', 'social media marketing', 'Bytzon'],
  openGraphTitle: 'Digital Marketing Services',
  openGraphDescription:
    'SEO, ads, and growth marketing to help your brand reach the right audience.',
  twitterTitle: 'Digital Marketing | Bytzon',
  twitterDescription:
    'SEO, paid ads, and growth marketing services by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
