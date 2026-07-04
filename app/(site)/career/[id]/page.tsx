import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import JsonLd from '@/components/JsonLd';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

interface Job {
  id: string;
  title: string;
  description: string;
  positions: string;
  type: string;
  location: string;
  tags: string[];
  createdAt: Date;
}

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const job = await prisma.job.findUnique({
    where: { id: params.id }
  });

  if (!job) {
    return buildMetadata({
      title: 'Job Not Found | Bytzon Careers',
      description: 'The requested job opportunity is no longer available.',
    });
  }

  return buildMetadata({
    title: `${job.title} | ${job.location} | Bytzon Careers`,
    description: `${job.title} position in ${job.location}. ${job.description.slice(0, 150)}...`,
    canonical: `https://www.bytzon.com/career/${job.id}`,
    keywords: [job.title, job.location, 'Bytzon careers', ...job.tags],
  });
}

export default async function JobDetailsPage({ params }: PageProps) {
  const jobId = params.id;
  let job: any = null;

  try {
    job = await prisma.job.findUnique({
      where: { id: jobId }
    });
  } catch (error) {
    console.error('Error fetching job details:', error);
  }

  if (!job) {
    return notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "title": job.title,
    "description": job.description,
    "hiringOrganization": {
      "@id": "https://www.bytzon.com/#organization"
    },
    "employmentType": job.type,
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": job.location,
        "addressCountry": "US"
      }
    },
    "datePosted": job.createdAt.toISOString().split('T')[0],
    "validThrough": new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    "skills": job.tags.join(", "),
    "url": `https://www.bytzon.com/career/${job.id}`,
    "baseSalary": {
      "@type": "MonetaryAmount",
      "currency": "USD",
      "value": {
        "@type": "QuantitativeValue",
        "unitText": "YEAR"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16 sm:pb-24">
      <JsonLd data={jsonLd} />
      
      {/* Dark cyber banner */}
      <section className="relative text-white py-20 lg:py-24 bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/5 text-white/80 font-bold text-xs tracking-wider uppercase">
            Careers
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {job.title}
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Join our expert product engineering and development teams at Bytzon.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="bg-purple/5 text-purple border border-purple/15 px-3 py-1.5 rounded-full">
                {job.type}
              </span>
              <span className="text-purple">
                {job.positions} position{job.positions !== '1' ? 's' : ''}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-500">
                📍 {job.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-gray-100 pb-6">
              {job.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="bg-gray-50 text-gray-500 border border-gray-100 px-2.5 py-1 rounded-full text-[10px] font-bold"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-950">
                Job Description
              </h2>
              <div className="text-gray-600 text-sm sm:text-base leading-relaxed space-y-4">
                {job.description.split('\n').map((paragraph: string, index: number) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="text-center pt-8 border-t border-gray-100">
              <Link
                href={`/jobs?jobId=${job.id}&title=${encodeURIComponent(job.title)}`}
                className="inline-block bg-gradient-to-r from-blue to-purple text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                Apply for this Position
              </Link>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/career"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-purple transition-colors text-sm font-semibold group"
            >
              <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              Back to Careers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}