import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Bytzon',
  description:
    'Review the Bytzon terms and conditions for using our website and services, including responsibilities and usage guidelines.',
  alternates: {
    canonical: 'https://www.bytzon.com/terms-conditions',
  },
  openGraph: {
    title: 'Terms & Conditions',
    description: 'Read the Bytzon terms and conditions for using our website and services.',
  },
  twitter: {
    title: 'Bytzon Terms & Conditions',
    description: 'Review the terms and conditions for using Bytzon website and services.',
  }
} as any;

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
