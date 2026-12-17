import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Game Development Services | Bytzon',
  description:
    'Bytzon offers game development services for web and mobile—game design, development, optimization, and launch support.',
  canonical: 'https://bytzon.com/services/game-development',
  keywords: ['game development', 'mobile game development', 'unity development', 'game design', 'Bytzon'],
  openGraphTitle: 'Game Development Services',
  openGraphDescription:
    'Design and build engaging games with Bytzon—from concept to launch.',
  twitterTitle: 'Game Development | Bytzon',
  twitterDescription:
    'Build engaging games with Bytzon game development services.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
