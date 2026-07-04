import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Web App Development Services | GenSols',
  description:
    'GenSols builds modern web applications—frontend and backend development, scalable architecture, integrations, and maintenance.',
  canonical: 'https://gensols.org/services/web-app-development',
  keywords: ['web app development', 'custom web development', 'Next.js development', 'backend development', 'GenSols'],
  openGraphTitle: 'Web App Development Services',
  openGraphDescription:
    'Build fast, scalable web applications with GenSols.',
  twitterTitle: 'Web App Development | GenSols',
  twitterDescription:
    'Custom web application development services by GenSols.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
