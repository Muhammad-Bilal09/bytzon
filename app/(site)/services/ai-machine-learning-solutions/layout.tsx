import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'AI & Machine Learning Solutions | Bytzon',
  description:
    'Build intelligent products with Bytzon AI & machine learning solutions—predictive analytics, automation, computer vision, and custom AI development.',
  canonical: 'https://bytzon.com/services/ai-machine-learning-solutions',
  keywords: ['AI solutions', 'machine learning development', 'Bytzon', 'predictive analytics', 'computer vision'],
  openGraphTitle: 'AI & Machine Learning Solutions',
  openGraphDescription:
    'Custom AI and ML solutions to automate workflows and unlock insights from your data.',
  twitterTitle: 'AI & Machine Learning Solutions | Bytzon',
  twitterDescription:
    'Explore Bytzon AI & ML services for modern products and automation.',
});

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
