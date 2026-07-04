import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import { buildMetadata } from "@/lib/seo";
import JsonLd from '@/components/JsonLd';

type PageProps = {
  params: {
    slug: string;
  };
};

const formatReadTime = (time: string) =>
  time.toLowerCase().includes("read") ? time : `${time} read`;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = await prisma.article.findFirst({
    where: { slug: params.slug } as any,
  });

  if (!article) {
    return buildMetadata({
      title: 'Article not found | Bytzon',
      description: 'The requested article could not be found.',
      canonical: `https://bytzon.com/blog/${params.slug}`,
      keywords: ['Bytzon blog', 'technology blog'],
    });
  }

  return buildMetadata({
    title: `${article.heading} | Bytzon Blog`,
    description: article.heading2,
    canonical: `https://www.bytzon.com/blog/${(article as any).slug || article.id}`,
    keywords: [
      'Bytzon tech insights',
      'Software engineering',
      'AI development',
      ...(article as any).tags || [],
      ...article.heading.split(' ').filter(w => w.length > 3).slice(0, 5)
    ],
    openGraphTitle: article.heading,
    openGraphDescription: article.heading2,
    twitterTitle: article.heading,
    twitterDescription: article.heading2,
    image: article.imgSrc,
  });
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const article = await prisma.article.findFirst({
    where: { slug: params.slug } as any,
  });

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.heading,
    "alternativeHeadline": article.heading2,
    "image": article.imgSrc,
    "author": {
      "@type": "Organization",
      "name": "Bytzon Team",
      "url": "https://www.bytzon.com"
    },
    "publisher": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "datePublished": new Date(article.createdAt).toISOString(),
    "dateModified": new Date(article.createdAt).toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.bytzon.com/blog/${(article as any).slug || article.id}`
    },
    "articleSection": "Technology",
    "keywords": (article as any).tags?.join(", ") || "software development, web development, mobile apps, AI, blockchain",
    "description": article.heading2,
    "url": `https://www.bytzon.com/blog/${(article as any).slug || article.id}`
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-16 sm:py-24" >
      <JsonLd data={jsonLd} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-purple transition-colors text-sm font-semibold group"
          >
            <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </Link>
        </div>

        <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-150">
          <div className="relative h-64 sm:h-[400px] md:h-[460px]">
            <Image
              src={article.imgSrc}
              alt={article.heading}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              priority
            />
          </div>

          <div className="p-6 sm:p-10 md:p-12 space-y-8">
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-100 px-3.5 py-2 rounded-full">
                <ClockIcon className="w-3.5 h-3.5" />
                {formatReadTime(article.time)}
              </span>
              <span className="flex items-center gap-1.5 bg-purple-50 text-purple border border-purple-100 px-3.5 py-2 rounded-full">
                <CalendarIcon className="w-3.5 h-3.5" />
                {article.date}
              </span>
              {article.name && (
                <span className="flex items-center gap-1.5 bg-gray-50 text-gray-600 border border-gray-150 px-3.5 py-2 rounded-full">
                  By {article.name}
                </span>
              )}

              {(article as any).tags && (article as any).tags.length > 0 && (article as any).tags.map((tag: string, i: number) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 px-3.5 py-2 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <header className="space-y-4">
              <span className="text-xs font-black tracking-widest text-purple uppercase block">
                Insight
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-950 leading-tight tracking-tight">
                {article.heading}
                {article.heading2 && (
                  <span className="block text-xl sm:text-2xl font-bold text-gray-500 mt-3 tracking-normal">
                    {article.heading2}
                  </span>
                )}
              </h1>
            </header>

            <div className="pt-6 border-t border-gray-100">
              <div
                className="article-body text-gray-800 space-y-6 [&_p]:leading-relaxed [&_p]:text-base sm:[&_p]:text-lg [&_p]:text-gray-700 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-gray-950 [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-gray-900 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-purple [&_a]:underline font-normal"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>
          </div>
        </article>
      </div>
    </section >
  );
}


