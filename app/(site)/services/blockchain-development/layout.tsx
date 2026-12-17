import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blockchain Development Services | Bytzon',
  description:
    'Bytzon provides blockchain development services including smart contracts, dApps, tokenization, and secure decentralized solutions.',
  canonical: 'https://bytzon.com/services/blockchain-development',
  keywords: ['blockchain development', 'smart contracts', 'dApp development', 'tokenization', 'Bytzon'],
  openGraphTitle: 'Blockchain Development Services',
  openGraphDescription:
    'Build secure decentralized applications and smart contracts with Bytzon.',
  twitterTitle: 'Blockchain Development | Bytzon',
  twitterDescription:
    'Smart contracts, dApps, and blockchain solutions built by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
