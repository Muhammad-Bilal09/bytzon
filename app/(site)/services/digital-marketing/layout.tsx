import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Digital Marketing Services | GenSols',
  description:
    'Grow faster with GenSols digital marketing services—SEO, paid ads, social media, content strategy, and performance marketing.',
  canonical: 'https://gensols.org/services/digital-marketing',
  keywords: ['digital marketing', 'SEO services', 'paid ads', 'social media marketing', 'GenSols'],
  openGraphTitle: 'Digital Marketing Services',
  openGraphDescription:
    'SEO, ads, and growth marketing to help your brand reach the right audience.',
  twitterTitle: 'Digital Marketing | GenSols',
  twitterDescription:
    'SEO, paid ads, and growth marketing services by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
