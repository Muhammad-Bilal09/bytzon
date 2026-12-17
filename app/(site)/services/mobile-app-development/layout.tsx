import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Mobile App Development Services | Bytzon',
  description:
    'Build high-quality iOS and Android apps with Bytzon—mobile strategy, UI/UX, development, and ongoing support.',
  canonical: 'https://bytzon.com/services/mobile-app-development',
  keywords: ['mobile app development', 'iOS app development', 'Android app development', 'React Native', 'Bytzon'],
  openGraphTitle: 'Mobile App Development Services',
  openGraphDescription:
    'iOS and Android mobile apps built by Bytzon—from idea to launch.',
  twitterTitle: 'Mobile App Development | Bytzon',
  twitterDescription:
    'Launch modern iOS and Android apps with Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
