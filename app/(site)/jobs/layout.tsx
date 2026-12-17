import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Apply for Jobs | Join the Bytzon Team',
  description: 'Submit your application to Bytzon Technologies. We are always looking for talented developers, designers, and AI experts to join our elite team.',
  canonical: 'https://www.bytzon.com/jobs',
  keywords: ['Bytzon jobs', 'job application', 'apply online', 'software careers'],
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
