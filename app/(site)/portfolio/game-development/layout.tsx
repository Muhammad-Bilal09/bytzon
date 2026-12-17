import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Game Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of game development projects—engaging experiences for web and mobile platforms.',
  canonical: 'https://bytzon.com/portfolio/game-development',
  keywords: ['game portfolio', 'game development projects', 'mobile games', 'Bytzon portfolio'],
  openGraphTitle: 'Game Development Portfolio',
  openGraphDescription:
    'Browse game development projects and case studies built by Bytzon.',
  twitterTitle: 'Game Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon game development projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
