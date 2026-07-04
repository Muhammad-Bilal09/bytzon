import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Game Development Services | GenSols',
  description:
    'GenSols offers game development services for web and mobile—game design, development, optimization, and launch support.',
  canonical: 'https://gensols.org/services/game-development',
  keywords: ['game development', 'mobile game development', 'unity development', 'game design', 'GenSols'],
  openGraphTitle: 'Game Development Services',
  openGraphDescription:
    'Design and build engaging games with GenSols—from concept to launch.',
  twitterTitle: 'Game Development | GenSols',
  twitterDescription:
    'Build engaging games with GenSols game development services.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
