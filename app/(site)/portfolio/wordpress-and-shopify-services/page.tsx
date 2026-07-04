import React from "react";
import PortfolioComponent from "../../../components/PortfolioComponent";
import { PortfolioItem } from "@/app/types/Type";
import { Project } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import JsonLd from '@/components/JsonLd';
import { Metadata } from 'next';

import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: 'WordPress & Shopify Portfolio | E-commerce Solutions | GenSols',
  description: 'Check out our WordPress and Shopify development projects. From custom theme development to complex e-commerce integrations, see how GenSols drives online retail growth.',
  canonical: 'https://www.gensols.org/portfolio/wordpress-and-shopify-services',
  keywords: [
    'WordPress portfolio',
    'Shopify development case studies',
    'E-commerce website projects',
    'Custom CMS solutions',
    'GenSols Shopify expertise',
    'WooCommerce development showcase',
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
        category: "Wordpress & Shopify"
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
        "name": "WordPress & Shopify Project Portfolio",
        "description": "Engaging and high-converting e-commerce solutions developed by GenSols Technologies.",
        "url": "https://www.gensols.org/portfolio/wordpress-and-shopify-services",
        "publisher": {
          "@id": "https://www.gensols.org/#organization"
        }
      },
      {
        "@type": "ItemList",
        "name": "CMS & E-commerce Case Studies",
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
        headerTitle="WordPress & Shopify Development Excellence"
        headerDescription="Check out our WordPress and Shopify development projects, including custom websites and e-commerce stores. Each project showcases our expertise in CMS solutions, online retail platforms, and creating engaging digital experiences for businesses."
        portfolioSectionTitle="Our WordPress & Shopify Projects"
      />
    </>
  );
}