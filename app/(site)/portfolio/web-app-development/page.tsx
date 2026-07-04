import React from "react";
import PortfolioComponent from "../../../components/PortfolioComponent";
import { PortfolioItem } from "@/app/types/Type";
import { Project } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import JsonLd from '@/components/JsonLd';
import { Metadata } from 'next';

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: 'Web App Development Portfolio | Scalable Web Solutions | GenSols',
  description: 'View our web application development projects. From enterprise SaaS platforms to complex web portals, see how GenSols delivers scalable and responsive web solutions.',
  canonical: 'https://www.gensols.org/portfolio/web-app-development',
  keywords: [
    'Web app portfolio',
    'SaaS development case studies',
    'React projects showcase',
    'Full-stack web applications',
    'GenSols web expertise',
    'Next.js development portfolio',
  ],
});

const categoryColors: Record<string, string> = {
  "Web App Development": "from-purple-500 to-purple-700",
  "Mobile App Development": "from-blue-500 to-blue-700",
  "Blockchain Development": "from-green-500 to-green-700",
  "AI & Machine Learning": "from-orange-500 to-orange-700",
  "Game Development": "from-pink-500 to-pink-700",
  "Wordpress & Shopify": "from-cyan-500 to-cyan-700",
};

export default async function PortfolioPage() {
  let items: PortfolioItem[] = [];

  try {
    const projects = await prisma.project.findMany({
      where: {
        category: "Web App Development"
      },
      orderBy: [
        { featured: "desc" },
        { createdAt: "desc" },
      ],
    });

    items = projects.map((project: Project, index: number) => ({
      id: index + 1,
      name: project.title,
      description: project.summary || "",
      tech: project.tags.join(", "),
      color: categoryColors[project.category] || "from-purple-500 to-purple-700",
      category: project.category,
      rating: 5,
      image: project.imageUrl,
      features: project.tags.slice(0, 4),
      fullDescription: project.description || "",
      deliverables: [
        "Frontend Development",
        "Backend API",
        "Database Design",
        "Testing & QA",
        "Deployment",
      ],
    }));

  } catch (error) {
    console.error('Error fetching projects:', error);
    items = [];
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Web Application Development Project Portfolio",
        "description": "Scalable and high-performance web applications developed by GenSols Technologies.",
        "url": "https://www.gensols.org/portfolio/web-app-development",
        "publisher": {
          "@id": "https://www.gensols.org/#organization"
        }
      },
      {
        "@type": "ItemList",
        "name": "Web Application Case Studies",
        "numberOfItems": items.length,
        "itemListElement": items.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "CreativeWork",
            "name": item.name,
            "description": item.description,
            "image": item.image,
            "keywords": item.tech,
            "author": {
              "@id": "https://www.gensols.org/#organization"
            }
          }
        }))
      }
    ]
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PortfolioComponent
        items={items}
        loading={false}
        showStats={true}
        showHeader={true}
        headerTitle="Web App Development Excellence"
        headerDescription="View our web application development portfolio, featuring responsive and scalable web solutions. Each project highlights our skills in modern web technologies, user-centric design, and delivering robust, high-performance digital platforms."
        portfolioSectionTitle="Our Web App Development Projects"
      />
    </>
  );
}
