import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { buildMetadata } from '@/lib/seo';

type LayoutProps = {
  params: {
    id: string;
  };
};

const toExcerpt = (text: string, maxLen = 160) => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen).trim()}…`;
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const job = await prisma.job.findUnique({
    where: { id: params.id },
  });

  const canonical = `https://bytzon.com/career/${params.id}`;

  if (!job) {
    return buildMetadata({
      title: 'Job not found | Bytzon Careers',
      description: 'The requested job posting could not be found.',
      canonical,
      keywords: ['Bytzon careers', 'software jobs', 'IT jobs'],
      openGraphTitle: 'Bytzon Careers',
      openGraphDescription: 'Explore open job positions at Bytzon.',
    });
  }

  return buildMetadata({
    title: `${job.title} | Bytzon Careers`,
    description: toExcerpt(job.description),
    canonical: `https://bytzon.com/career/${job.id}`,
    keywords: ['Bytzon careers', job.title, ...job.tags],
    openGraphTitle: `${job.title} | Careers at Bytzon`,
    openGraphDescription: toExcerpt(job.description),
    twitterTitle: `${job.title} | Bytzon Careers`,
    twitterDescription: toExcerpt(job.description),
  });
}

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
