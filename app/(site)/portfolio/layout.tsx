import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Bytzon Portfolio | Case Studies & Software Projects',
  description:
    'Explore Bytzon portfolio of web apps, mobile apps, AI solutions, and digital products built for startups and enterprises.',
  alternates: {
    canonical: 'https://www.bytzon.com/portfolio',
  },
  openGraph: {
    title: 'Bytzon Portfolio',
    description: 'Browse case studies and projects built by Bytzon across web, mobile, and AI.',
  },
  twitter: {
    title: 'Bytzon Portfolio',
    description: 'Explore Bytzon case studies and software projects.',
  }
} as any;

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
