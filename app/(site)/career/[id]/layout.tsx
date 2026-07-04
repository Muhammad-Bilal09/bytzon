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

  const canonical = `https://gensols.org/career/${params.id}`;

  if (!job) {
    return buildMetadata({
      title: 'Job not found | GenSols Careers',
      description: 'The requested job posting could not be found.',
      canonical,
      keywords: ['GenSols careers', 'software jobs', 'IT jobs'],
      openGraphTitle: 'GenSols Careers',
      openGraphDescription: 'Explore open job positions at GenSols.',
    });
  }

  return buildMetadata({
    title: `${job.title} | GenSols Careers`,
    description: toExcerpt(job.description),
    canonical: `https://gensols.org/career/${job.id}`,
    keywords: ['GenSols careers', job.title, ...job.tags],
    openGraphTitle: `${job.title} | Careers at GenSols`,
    openGraphDescription: toExcerpt(job.description),
    twitterTitle: `${job.title} | GenSols Careers`,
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
