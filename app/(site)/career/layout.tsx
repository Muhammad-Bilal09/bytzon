import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Careers at Bytzon | Jobs, Internships & Growth Opportunities',
  description:
    'Join Bytzon and build your career in software development. Explore jobs, internships, and growth opportunities with our innovative tech team.',
  canonical: 'https://bytzon.vercel.app/career',
  keywords: [
    'Bytzon careers',
    'software jobs',
    'IT jobs',
    'developer careers',
    'tech internships',
  ],
  openGraphTitle: 'Careers at Bytzon',
  openGraphDescription:
    'Build your future with Bytzon. Explore open positions and grow with an innovative software company.',
  twitterTitle: 'Careers at Bytzon',
  twitterDescription:
    'Explore jobs and internships at Bytzon and grow with our software and AI team.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
