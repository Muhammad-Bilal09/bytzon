"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, ClockIcon, CalendarIcon, EyeIcon } from "@heroicons/react/24/outline";

const gradientBackgrounds = [
  "from-blue-500/10 via-purple-500/10 to-pink-500/10",
  "from-green-500/10 via-teal-500/10 to-cyan-500/10",
  "from-orange-500/10 via-red-500/10 to-yellow-500/10",
];

const categoryColors = [
  "bg-blue-100 text-blue-800 border border-blue-200",
  "bg-purple-100 text-purple-800 border border-purple-200",
  "bg-green-100 text-green-800 border border-green-200",
  "bg-orange-100 text-orange-800 border border-orange-200",
  "bg-pink-100 text-pink-800 border border-pink-200",
];

interface ArticleCardData {
  id: string;
  time: string;
  heading: string;
  heading2: string;
  date: string;
  imgSrc: string;
  name: string;
  tags?: string[];
}

const formatReadTime = (time: string) =>
  time.toLowerCase().includes("read") ? time : `${time} read`;

const SkeletonCard = () => (
  <div className="rounded-3xl border border-gray-150 bg-white p-6 space-y-4 animate-pulse">
    <div className="relative h-52 bg-gray-100 rounded-2xl overflow-hidden skeleton-shimmer"></div>
    <div className="h-4 w-1/4 bg-gray-150 rounded-md skeleton-shimmer"></div>
    <div className="h-6 w-3/4 bg-gray-150 rounded-md skeleton-shimmer"></div>
    <div className="h-4 w-5/6 bg-gray-150 rounded-md skeleton-shimmer"></div>
    <div className="h-4 w-1/2 bg-gray-150 rounded-md skeleton-shimmer"></div>
  </div>
);

const LoadingState = () => (
  <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white" id="blog-section">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 sm:mb-16">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-softpurple/40 border border-purple/15 text-purple font-semibold text-xs tracking-wider uppercase mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-purple"></span>
          Insights & Updates
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Our Latest Posts
        </h2>
      </div>
      <div className="grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  </div>
);

const EmptyState = () => (
  <div className="text-center py-16 bg-white rounded-3xl border border-gray-150 p-8 shadow-sm">
    <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-purple/5 rounded-full flex items-center justify-center text-purple">
      <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9m0 0v12m0-12a2 2 0 012-2h2a2 2 0 012 2m-6 9v-2m0 0V9m0 2h4" />
      </svg>
    </div>
    <h3 className="text-lg sm:text-xl font-bold text-gray-950 mb-2">No articles yet</h3>
    <p className="text-gray-500 text-sm sm:text-base">Check back later for fresh Bytzon insights.</p>
  </div>
);

const ArticleCard = ({ article, index }: { article: ArticleCardData; index: number }) => (
  <Link
    href={`/blog/${(article as any).slug || article.id}`}
    className="group block rounded-3xl overflow-hidden bg-white border border-gray-150 shadow-md hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1.5 hover:border-purple/20 transition-all duration-300"
  >
    {/* Image Container */}
    <div className="relative h-56 overflow-hidden">
      <Image
        src={article.imgSrc}
        alt={article.heading}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 400px"
        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        priority
      />
      {/* Read Time Badge */}
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-gray-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
        <ClockIcon className="w-3.5 h-3.5 text-purple" />
        {formatReadTime(article.time)}
      </div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500 ease-out" />
    </div>
    <div className="p-6 space-y-4 flex flex-col h-[calc(100%-14rem)]">
      <div className="flex items-center gap-2 text-xs font-semibold text-purple">
        <CalendarIcon className="w-4 h-4" />
        <span>{article.date}</span>
      </div>

      <h3 className="text-xl font-bold text-gray-950 leading-tight line-clamp-2 group-hover:text-purple transition-colors duration-200">
        {article.heading}
      </h3>

      <p className="text-sm text-gray-600 leading-relaxed line-clamp-2 flex-1">
        {article.heading2}
      </p>

      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {article.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-softpurple/40 border border-purple/10 text-purple"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100 group-hover:border-gray-200 transition-colors duration-200">
        <span className="text-sm font-bold text-blue flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
          Read article
          <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  </Link>
);

export default function ArticlesSection() {
  const [articles, setArticles] = useState<ArticleCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchArticles = async () => {
      try {
        const response = await fetch("/api/articles");
        if (!response.ok) {
          throw new Error("Failed to fetch articles");
        }
        const data: ArticleCardData[] = await response.json();
        if (isMounted) {
          setArticles(data.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchArticles();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";
    document.head.appendChild(link);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("animate__animated", "animate__fadeIn", "animate__slower");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  return (
    <div className="py-16 sm:py-24 bg-gradient-to-b from-gray-50 to-white" id="blog-section" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Our Latest Posts
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover insightful articles, technology tips, and industry news written by our team of experts.
          </p>
        </div>

        {articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <ArticleCard key={article.id} article={article} index={index} />
            ))}
          </div>
        )}
        {articles.length > 0 && (
          <div className="text-center mt-16">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue to-purple text-white font-bold rounded-xl hover:shadow-xl hover:shadow-purple/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              View All Articles
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}