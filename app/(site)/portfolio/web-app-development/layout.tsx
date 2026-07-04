import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Web App Projects Portfolio | GenSols',
  description:
    'Explore GenSols portfolio of web application projects—modern UI, scalable architecture, and high-performance web experiences.',
  canonical: 'https://gensols.org/portfolio/web-app-development',
  keywords: ['web app portfolio', 'web development projects', 'Next.js projects', 'GenSols portfolio'],
  openGraphTitle: 'Web App Portfolio',
  openGraphDescription:
    'Browse web application case studies and projects built by GenSols.',
  twitterTitle: 'Web App Portfolio | GenSols',
  twitterDescription:
    'Explore GenSols web app projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
