import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Web App Development Services | Bytzon',
  description:
    'Bytzon builds modern web applications—frontend and backend development, scalable architecture, integrations, and maintenance.',
  canonical: 'https://bytzon.com/services/web-app-development',
  keywords: ['web app development', 'custom web development', 'Next.js development', 'backend development', 'Bytzon'],
  openGraphTitle: 'Web App Development Services',
  openGraphDescription:
    'Build fast, scalable web applications with Bytzon.',
  twitterTitle: 'Web App Development | Bytzon',
  twitterDescription:
    'Custom web application development services by Bytzon.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
