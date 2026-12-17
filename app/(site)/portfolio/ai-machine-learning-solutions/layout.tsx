import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AI & ML Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of AI and machine learning projects—automation, analytics, intelligent systems, and data-driven products.',
  canonical: 'https://bytzon.com/portfolio/ai-machine-learning-solutions',
  keywords: ['AI portfolio', 'machine learning projects', 'Bytzon portfolio', 'data science', 'automation'],
  openGraphTitle: 'AI & Machine Learning Portfolio',
  openGraphDescription:
    'Browse AI and machine learning case studies built by Bytzon.',
  twitterTitle: 'AI & ML Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon AI and machine learning projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
