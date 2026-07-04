import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AI & ML Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of AI and machine learning projects—automation, analytics, intelligent systems, and data-driven products.',
  canonical: 'https://gensols.org/portfolio/ai-machine-learning-solutions',
  keywords: ['AI portfolio', 'machine learning projects', 'GenSols portfolio', 'data science', 'automation'],
  openGraphTitle: 'AI & Machine Learning Portfolio',
  openGraphDescription:
    'Browse AI and machine learning case studies built by GenSols.',
  twitterTitle: 'AI & ML Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols AI and machine learning projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
