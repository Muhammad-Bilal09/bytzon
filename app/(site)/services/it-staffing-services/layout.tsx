import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'IT Staffing Services | GenSols',
  description:
    'Scale your team with GenSols IT staffing services—hire vetted developers, designers, and product talent for short or long-term needs.',
  canonical: 'https://gensols.org/services/it-staffing-services',
  keywords: ['IT staffing', 'staff augmentation', 'hire developers', 'dedicated teams', 'GenSols'],
  openGraphTitle: 'IT Staffing Services',
  openGraphDescription:
    'Hire vetted tech talent with GenSols—fast, flexible, and reliable staffing.',
  twitterTitle: 'IT Staffing | GenSols',
  twitterDescription:
    'Staff augmentation and dedicated tech teams by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
