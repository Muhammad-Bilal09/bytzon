import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blockchain Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of blockchain projects—smart contracts, decentralized apps, and secure Web3 solutions.',
  canonical: 'https://bytzon.com/portfolio/blockchain-development',
  keywords: ['blockchain portfolio', 'smart contract projects', 'Web3 case studies', 'Bytzon portfolio'],
  openGraphTitle: 'Blockchain Portfolio',
  openGraphDescription:
    'Browse blockchain case studies and Web3 projects built by Bytzon.',
  twitterTitle: 'Blockchain Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon blockchain development projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
