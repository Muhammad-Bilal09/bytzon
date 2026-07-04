import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy | Bytzon',
  description:
    'Read Bytzon privacy policy to understand how we collect, use, and protect information when you use our website and services.',
  alternates: {
    canonical: 'https://www.bytzon.com/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy',
    description: 'Learn how Bytzon collects, uses, and protects information across our website and services.',
  },
  twitter: {
    title: 'Bytzon Privacy Policy',
    description: 'Read the Bytzon privacy policy and how we protect user information.',
  }
} as any;

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
