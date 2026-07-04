import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Apply for Jobs | Join the GenSols Team',
  description: 'Submit your application to GenSols Technologies. We are always looking for talented developers, designers, and AI experts to join our elite team.',
  canonical: 'https://www.gensols.org/jobs',
  keywords: ['GenSols jobs', 'job application', 'apply online', 'software careers'],
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
