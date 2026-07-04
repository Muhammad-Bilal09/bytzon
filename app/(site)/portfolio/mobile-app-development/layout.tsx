import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mobile App Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of mobile app projects—iOS and Android apps built for startups and enterprises.',
  canonical: 'https://gensols.org/portfolio/mobile-app-development',
  keywords: ['mobile app portfolio', 'iOS apps', 'Android apps', 'GenSols portfolio', 'app case studies'],
  openGraphTitle: 'Mobile App Portfolio',
  openGraphDescription:
    'Browse mobile app projects and case studies built by GenSols.',
  twitterTitle: 'Mobile App Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols mobile app projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
