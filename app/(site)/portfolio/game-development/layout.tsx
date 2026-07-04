import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Game Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of game development projects—engaging experiences for web and mobile platforms.',
  canonical: 'https://gensols.org/portfolio/game-development',
  keywords: ['game portfolio', 'game development projects', 'mobile games', 'GenSols portfolio'],
  openGraphTitle: 'Game Development Portfolio',
  openGraphDescription:
    'Browse game development projects and case studies built by GenSols.',
  twitterTitle: 'Game Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols game development projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
