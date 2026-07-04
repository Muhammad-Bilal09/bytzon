import type { Metadata } from "next";
import type { Article } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  EyeIcon,
  TagIcon,
} from "@heroicons/react/24/outline";
import JsonLd from '@/components/JsonLd';

type ArticleWithTags = Article & { tags: string[] };

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tech Blog | Insights on Software & AI | Bytzon",
  description: "Explore expert insights from Bytzon on software development, AI innovation, product engineering, and startup growth. Stay ahead with the latest technical trends.",
  canonical: "https://www.gensols.org/blog",
  keywords: [
    "Bytzon tech blog",
    "Software engineering insights",
    "AI development trends",
    "Product strategy for startups",
    "Modern tech stack reviews",
    "Software company blog",
  ],
  openGraphTitle: "Bytzon Blog: Engineering the Future",
  openGraphDescription: "In-depth articles and lessons learned from the frontlines of product engineering and AI.",
});

const categoryColors = [
  "bg-blue-50 text-blue-700 border border-blue-100",
  "bg-purple-50 text-purple-700 border border-purple-100",
  "bg-indigo-50 text-indigo-700 border border-indigo-100",
];

const stripHtml = (html: string) =>
  html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();

const getExcerpt = (html: string, limit = 160) => {
  const cleanText = stripHtml(html);
  if (cleanText.length <= limit) return cleanText;
  return `${cleanText.slice(0, limit).trim()}…`;
};

const formatReadTime = (time: string) =>
  time.toLowerCase().includes("read") ? time : `${time} read`;

const EmptyState = () => (
  <div className="bg-white rounded-3xl border border-gray-150 p-12 text-center max-w-lg mx-auto shadow-sm">
    <div className="w-20 h-20 mx-auto rounded-3xl bg-purple/5 flex items-center justify-center mb-6 text-purple">
      <CalendarIcon className="w-10 h-10" />
    </div>
    <h3 className="text-2xl font-bold text-gray-950 mb-3">
      Coming Soon
    </h3>
    <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
      We are crafting incredible stories and insights. Check back soon for fresh content from our team.
    </p>
  </div>
);

const FeaturedArticle = ({ article }: { article: ArticleWithTags }) => (
  <Link
    href={`/blog/${(article as any).slug || article.id}`}
    className="group block rounded-3xl overflow-hidden bg-white border border-gray-150 shadow-md hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1.5 hover:border-purple/20 transition-all duration-300"
  >
    <div className="relative h-[320px] sm:h-[420px] lg:h-[480px]">
      <Image
        src={article.imgSrc}
        alt={article.heading}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1080px"
        className="object-cover group-hover:scale-102 transition-transform duration-500"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-white">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold border border-white/20">
              <ClockIcon className="w-3.5 h-3.5" />
              {formatReadTime(article.time)}
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold border border-white/20">
              <CalendarIcon className="w-3.5 h-3.5" />
              {article.date}
            </span>
            {article.tags && article.tags.length > 0 && article.tags.slice(0, 3).map((tag, i) => (
              <span key={i} className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold border border-white/20">
                #{tag}
              </span>
            ))}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            {article.heading}
          </h2>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed line-clamp-2">
            {getExcerpt(article.content, 200)}
          </p>
          <div className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-blue-300 transition-colors pt-2">
            <span>Read Featured Blog</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
          </div>
        </div>
      </div>
    </div>
  </Link>
);

const ArticleCard = ({ article, index }: { article: ArticleWithTags; index: number }) => (
  <Link
    href={`/blog/${(article as any).slug || article.id}`}
    className="group relative flex flex-col rounded-3xl bg-white border border-gray-150 shadow-md hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1.5 hover:border-purple/20 transition-all duration-300 overflow-hidden"
  >
    <div className="relative h-60 overflow-hidden">
      <Image
        src={article.imgSrc}
        alt={article.heading}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
      />
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
        <ClockIcon className="w-3.5 h-3.5 text-purple" />
        {formatReadTime(article.time)}
      </div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 ease-out" />
    </div>

    <div className="flex-1 p-6 space-y-4 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-purple">
          <CalendarIcon className="w-4 h-4" />
          <span>{article.date}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-950 leading-tight line-clamp-2 group-hover:text-purple transition-colors duration-200">
          {article.heading}
        </h3>
        
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
          {getExcerpt(article.content)}
        </p>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-100">
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {article.tags.slice(0, 3).map((tag: any, i: number) => (
              <span
                key={i}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${categoryColors[i % categoryColors.length]}`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
        <span className="inline-flex items-center gap-2 text-sm font-bold text-blue group-hover:gap-3 transition-all duration-200">
          Read article
          <ArrowRightIcon className="w-4 h-4" />
        </span>
      </div>
    </div>
  </Link>
);

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  }) as ArticleWithTags[];

  const [featured, ...rest] = articles;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Bytzon Tech Blog",
    "url": "https://www.gensols.org/blog",
    "description": "Insights on Software, AI & Startups",
    "publisher": {
      "@type": "Organization",
      "@id": "https://www.gensols.org/#organization"
    },
    "blogPost": articles.map(article => ({
      "@type": "BlogPosting",
      "headline": article.heading,
      "url": `https://www.gensols.org/blog/${(article as any).slug || article.id}`,
      "datePublished": article.createdAt.toISOString(),
      "image": article.imgSrc
    }))
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-lightblue/20 via-white to-white py-12 sm:py-20 lg:py-28">
      <JsonLd data={jsonLd} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-softpurple/40 border border-purple/15 text-purple font-semibold text-xs tracking-wider uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-purple"></span>
            Insights & Articles
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Thought Leadership
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Deep dives into engineering guidelines, architecture, and technology innovations powering modern digital products.
          </p>
        </header>

        {articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-16 sm:space-y-24">
            {featured && (
              <div>
                <div className="flex items-center gap-2.5 mb-8">
                  <div className="w-1.5 h-6 bg-blue rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-950">Featured Post</h2>
                </div>
                <FeaturedArticle article={featured} />
              </div>
            )}

            {rest.length > 0 && (
              <div>
                <div className="flex items-center gap-2.5 mb-8">
                  <div className="w-1.5 h-6 bg-purple rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-950">Latest Articles</h2>
                </div>
                <div className="grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((article, index) => (
                    <ArticleCard
                      key={article.id}
                      article={article}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            )}
            
            <div className="relative overflow-hidden bg-gradient-to-r from-blue via-brightpurple to-purple rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl shadow-purple/10">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
                <h3 className="text-2xl sm:text-3xl font-extrabold">Stay Updated</h3>
                <p className="text-sm sm:text-base text-white/90">
                  Get the latest technical articles and product insights delivered directly to your inbox.
                </p>
                <div className="pt-4">
                  <Link href="/contact">
                    <button className="bg-white text-purple px-8 py-3 rounded-xl font-bold text-sm sm:text-base hover:bg-purple-50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                      Contact Us
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
