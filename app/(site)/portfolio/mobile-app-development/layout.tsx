import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mobile App Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of mobile app projects—iOS and Android apps built for startups and enterprises.',
  canonical: 'https://bytzon.com/portfolio/mobile-app-development',
  keywords: ['mobile app portfolio', 'iOS apps', 'Android apps', 'Bytzon portfolio', 'app case studies'],
  openGraphTitle: 'Mobile App Portfolio',
  openGraphDescription:
    'Browse mobile app projects and case studies built by Bytzon.',
  twitterTitle: 'Mobile App Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon mobile app projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
