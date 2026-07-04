import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import BlockchainClient from './BlockchainClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Secure Blockchain Development Services | GenSols Technologies',
  description: 'Expert blockchain development company providing smart contracts, dApps, NFT marketplaces, and enterprise blockchain solutions. Secure and transparent web3 systems.',
  canonical: 'https://www.gensols.org/services/blockchain-development',
  keywords: [
    'blockchain development',
    'smart contract development',
    'dApp development',
    'NFT marketplace builder',
    'Enterprise blockchain',
    'DeFi solutions',
    'Web3 services',
    'Gensols blockchain',
  ],
  openGraphTitle: 'Decentralized Blockchain Solutions by GenSols Technologies',
  openGraphDescription: 'Build the future of trust with our secure blockchain and smart contract development services.',
  image: 'https://www.gensols.org/images/services/blockchain-og.png',
});

export default function BlockchainPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Blockchain Development Services",
    "description": "Expert smart contracts, dApps, NFT marketplaces, and enterprise blockchain solutions.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "Blockchain Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BlockchainClient />
    </>
  );
}