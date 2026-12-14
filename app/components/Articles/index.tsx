"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, ClockIcon, CalendarIcon } from "@heroicons/react/24/outline";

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

  if (loading || articles.length === 0) return null;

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

        <div className="grid gap-8 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
        <div className="text-center mt-16">
          <Link href="/blog" className="btn-primary gap-2">
            View All Articles
            <ArrowRightIcon className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}