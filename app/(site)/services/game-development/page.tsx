import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import GameDevelopmentClient from './GameDevelopmentClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Top Game Development Company | GenSols Technologies',
  description: 'Gensols offers professional game development services. From 3D mobile games to VR/AR experiences, we bring your vision to life with expert game designers and developers.',
  canonical: 'https://www.gensols.org/services/game-development',
  keywords: [
    'Game development services',
    '3D game development',
    'Mobile game developers',
    'VR/AR gaming solutions',
    'Unity game development',
    'Unreal Engine services',
    'Gensols game development',
    'Professional game designers',
  ],
  openGraphTitle: 'Immersive Game Development Solutions by GenSols Technologies',
  openGraphDescription: 'Building engaging and high-performance games for mobile, PC, and consoles.',
  image: 'https://www.gensols.org/images/services/game-dev-og.png',
});

export default function GameDevelopmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Game Development Services",
    "description": "Professional 3D mobile games, VR/AR experiences, and interactive gaming solutions.",
    "provider": {
      "@id": "https://www.gensols.org/#organization"
    },
    "serviceType": "Game Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameDevelopmentClient />
    </>
  );
}