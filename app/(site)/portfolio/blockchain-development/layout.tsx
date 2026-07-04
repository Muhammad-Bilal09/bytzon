import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Blockchain Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of blockchain projects—smart contracts, decentralized apps, and secure Web3 solutions.',
  canonical: 'https://gensols.org/portfolio/blockchain-development',
  keywords: ['blockchain portfolio', 'smart contract projects', 'Web3 case studies', 'GenSols portfolio'],
  openGraphTitle: 'Blockchain Portfolio',
  openGraphDescription:
    'Browse blockchain case studies and Web3 projects built by GenSols.',
  twitterTitle: 'Blockchain Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols blockchain development projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
