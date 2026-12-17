import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Web App Projects Portfolio | Bytzon',
  description:
    'Explore Bytzon portfolio of web application projects—modern UI, scalable architecture, and high-performance web experiences.',
  canonical: 'https://bytzon.com/portfolio/web-app-development',
  keywords: ['web app portfolio', 'web development projects', 'Next.js projects', 'Bytzon portfolio'],
  openGraphTitle: 'Web App Portfolio',
  openGraphDescription:
    'Browse web application case studies and projects built by Bytzon.',
  twitterTitle: 'Web App Portfolio | Bytzon',
  twitterDescription:
    'Explore Bytzon web app projects and case studies.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
