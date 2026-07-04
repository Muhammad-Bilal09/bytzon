import React from "react";
import PortfolioComponent from "../../components/PortfolioComponent";
import { PortfolioItem } from "@/app/types/Type";
import { Project } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import JsonLd from '@/components/JsonLd';
import { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Our Portfolio | Innovative Software Solutions | Bytzon',
  description: 'Explore our portfolio of successful projects in AI, Blockchain, Web development, and Mobile apps. Discover how Bytzon delivers high-impact digital solutions for global clients.',
  canonical: 'https://www.bytzon.com/portfolio',
  keywords: [
    'Software development portfolio',
    'AI project showcases',
    'Blockchain development examples',
    'Custom web app portfolio',
    'Mobile app development gallery',
    'Bytzon success stories',
    'Digital transformation case studies',
  ],
  openGraphTitle: 'Bytzon Portfolio: Tailored Digital Excellence',
  openGraphDescription: 'A showcase of our premium software development and digital innovation projects.',
  image: 'https://www.bytzon.com/images/portfolio-og.png',
});

export default async function PortfolioPage() {
  let items: PortfolioItem[] = [];

  try {
    const projects = await prisma.project.findMany({
      where: { featured: true },
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }]
    });

    const defaultColors = [
      "from-purple-500 to-purple-700",
      "from-blue-500 to-blue-700",
      "from-green-500 to-green-700"
    ];

    items = projects.map((project: Project, index: number) => ({
      id: index + 1,
      name: project.title,
      description: project.summary || "",
      tech: project.tags.join(", ") || "Next.js, React, TypeScript",
      color: defaultColors[index % defaultColors.length],
      category: project.category,
      rating: 5,
      image: project.imageUrl,
      features: project.tags.length > 0 ? project.tags : ["Modern Design", "Responsive", "User Friendly", "High Performance"],
      fullDescription: project.description || project.summary || "",
      deliverables: [
        "Frontend Development",
        "Backend API",
        "User Interface",
        "Database Design",
        "Deployment"
      ],
    }));

  } catch (error) {
    console.error('Error fetching projects:', error);
    items = [];
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Portfolio - Bytzon",
    "description": "Explore our portfolio of innovative software development projects, showcasing custom web applications, mobile app development, and advanced digital solutions.",
    "url": "https://www.bytzon.com/portfolio",
    "mainEntity": {
      "@type": "ItemList",
      "name": "Software Development Projects",
      "numberOfItems": items.length,
      "itemListElement": items.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "CreativeWork",
          "name": item.name,
          "description": item.description,
          "genre": item.category,
          "creator": {
            "@type": "Organization",
            "name": "Bytzon LLC"
          },
          "image": item.image,
          "url": `https://www.bytzon.com/portfolio#${item.name.toLowerCase().replace(/\s+/g, '-')}`
        }
      }))
    },
    "publisher": {
      "@type": "Organization",
      "name": "Bytzon LLC",
      "url": "https://www.bytzon.com",
      "logo": "https://www.bytzon.com/images/logos/bytzon_logo.png"
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PortfolioComponent
        items={items}
        loading={false}
        showStats={true}
        showHeader={true}
        headerDescription="Explore our portfolio of innovative software development projects, showcasing custom web applications, mobile app development, and advanced digital solutions. Each project highlights our commitment to quality, innovation, and delivering exceptional results for our clients."
        portfolioSectionTitle="Our Projects"
      />
    </>
  );
}
