import React from "react";
import PortfolioComponent from "../../../components/PortfolioComponent";
import { PortfolioItem } from "@/app/types/Type";
import { Project } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import JsonLd from '@/components/JsonLd';
import { Metadata } from 'next';

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: 'AI & Machine Learning Portfolio | Intelligent Solutions by GenSols',
  description: 'Explore our portfolio of cutting-edge AI and Machine Learning projects. From predictive analytics to NLP, see how we build intelligent digital products.',
  canonical: 'https://www.gensols.org/portfolio/ai-machine-learning-solutions',
  keywords: [
    'AI portfolio',
    'Machine Learning projects',
    'NLP solutions',
    'Predictive analytics case studies',
    'GenSols AI expertise',
    'Custom AI applications',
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
        category: "AI & Machine Learning"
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
        "name": "AI & Machine Learning Project Portfolio",
        "description": "A collection of innovative AI and ML projects developed by GenSols Technologies.",
        "url": "https://www.gensols.org/portfolio/ai-machine-learning-solutions",
        "publisher": {
          "@id": "https://www.gensols.org/#organization"
        }
      },
      {
        "@type": "ItemList",
        "name": "AI & ML Case Studies",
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
        headerTitle="AI/ML solution Development Excellence"
        headerDescription="Discover our AI and machine learning development projects, featuring intelligent solutions powered by artificial intelligence and data-driven technologies. Each project demonstrates our expertise in innovative AI/ML applications and commitment to delivering cutting-edge digital products."
        portfolioSectionTitle="Our AI & Machine Learning Projects"
      />
    </>
  );
}