import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch dynamic content
  const [articles, jobs] = await Promise.all([
    prisma.article.findMany({ select: { id: true, slug: true, createdAt: true } }),
    prisma.job.findMany({ select: { id: true, createdAt: true } })
  ])

  const baseUrl = 'https://www.bytzon.com'

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/career`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/jobs`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
  ]

  // Service pages
  const servicePages = [
    'ai-machine-learning-solutions',
    'blockchain-development',
    'digital-marketing',
    'game-development',
    'it-staffing-services',
    'mobile-app-development',
    'saas-product-services',
    'web-app-development',
    'wordpress-and-shopify-services'
  ].map(service => ({
    url: `${baseUrl}/services/${service}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Portfolio pages
  const portfolioPages = [
    'web-app-development',
    'mobile-app-development',
    'ai-machine-learning-solutions',
    'blockchain-development',
    'game-development',
    'wordpress-and-shopify-services'
  ].map(portfolio => ({
    url: `${baseUrl}/portfolio/${portfolio}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Dynamic blog/article pages
  const blogPages = articles.map(article => ({
    url: `${baseUrl}/blog/${article.slug || article.id}`,
    lastModified: article.createdAt,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  // Dynamic job pages
  const jobPages = jobs.map(job => ({
    url: `${baseUrl}/career/${job.id}`,
    lastModified: job.createdAt,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  return [
    ...staticPages,
    ...servicePages,
    ...portfolioPages,
    ...blogPages,
    ...jobPages,
  ]
}