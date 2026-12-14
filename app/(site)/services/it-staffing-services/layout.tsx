import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'IT Staffing Services',
  description:
    'Scale your team with Bytzon IT staffing services—hire developers, designers, and product talent for short or long-term needs.',
  canonical: 'https://www.bytzon.com/services/it-staffing-services',
  keywords: ['IT staffing', 'staff augmentation', 'hire developers', 'dedicated teams', 'Bytzon'],
  openGraphTitle: 'IT Staffing Services',
  openGraphDescription:
    'Hire technical talent with Bytzon—fast, flexible, and reliable staffing.',
  twitterTitle: 'IT Staffing',
  twitterDescription:
    'Staff augmentation and dedicated tech teams by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
