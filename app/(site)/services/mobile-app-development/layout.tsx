import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mobile App Development Services | GenSols',
  description:
    'Build high-quality iOS and Android apps with GenSols—mobile strategy, UI/UX, development, and ongoing support.',
  canonical: 'https://gensols.org/services/mobile-app-development',
  keywords: ['mobile app development', 'iOS app development', 'Android app development', 'React Native', 'GenSols'],
  openGraphTitle: 'Mobile App Development Services',
  openGraphDescription:
    'iOS and Android mobile apps built by GenSols—from idea to launch.',
  twitterTitle: 'Mobile App Development | GenSols',
  twitterDescription:
    'Launch modern iOS and Android apps with GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
