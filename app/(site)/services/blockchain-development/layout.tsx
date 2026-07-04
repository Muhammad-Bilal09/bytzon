import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blockchain Development Services | GenSols',
  description:
    'GenSols provides blockchain development services including smart contracts, dApps, tokenization, and secure decentralized solutions.',
  canonical: 'https://gensols.org/services/blockchain-development',
  keywords: ['blockchain development', 'smart contracts', 'dApp development', 'tokenization', 'GenSols'],
  openGraphTitle: 'Blockchain Development Services',
  openGraphDescription:
    'Build secure decentralized applications and smart contracts with GenSols.',
  twitterTitle: 'Blockchain Development | GenSols',
  twitterDescription:
    'Smart contracts, dApps, and blockchain solutions built by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
