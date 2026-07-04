import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Services | Bytzon Software Development & AI Solutions',
  description:
    'Explore Bytzon services in web development, mobile apps, AI/ML, blockchain, digital marketing, IT staffing, and product engineering.',
  alternates: {
    canonical: 'https://www.bytzon.com/services',
  },
  openGraph: {
    title: 'Bytzon Services',
    description: 'Web, mobile, AI, blockchain, and product engineering services to help you build and scale.',
  },
  twitter: {
    title: 'Bytzon Services',
    description: 'Explore Bytzon services across software development, AI, and digital solutions.',
  }
} as any;

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
