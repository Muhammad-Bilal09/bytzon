import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import MobileAppDevelopmentClient from './MobileAppDevelopmentClient';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Custom iOS & Android App Development | Bytzon Technologies',
  description: 'Bytzon is a leading mobile app development company. We build high-performance, user-centric iOS and Android applications using React Native, Flutter, and native technologies.',
  canonical: 'https://www.bytzon.com/services/mobile-app-development',
  keywords: [
    'Mobile app development',
    'iOS app development',
    'Android app development',
    'Cross-platform mobile apps',
    'React Native developers',
    'Flutter app development',
    'Mobile UI/UX design',
    'Bytzon mobile apps',
  ],
  openGraphTitle: 'Innovative Mobile App Solutions by Bytzon Technologies',
  openGraphDescription: 'From concept to launch, we create mobile experiences that users love.',
  image: 'https://www.bytzon.com/images/services/mobile-app-og.png',
});

export default function MobileAppDevelopmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mobile App Development Services",
    "description": "Bytzon builds high-performance, user-centric iOS and Android applications using React Native, Flutter, and native technologies.",
    "provider": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "serviceType": "Mobile App Development",
    "areaServed": "Global"
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <MobileAppDevelopmentClient />
    </>
  );
}