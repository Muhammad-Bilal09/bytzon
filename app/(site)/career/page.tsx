import React from 'react';
import Link from 'next/link';
import Btn from '@/app/components/atom/button';
import { buildMetadata } from '@/lib/seo';
import { prisma } from "@/lib/prisma";
import JsonLd from '@/components/JsonLd';
import { Metadata } from 'next';
import { Job } from "@prisma/client";
import {
  CalendarIcon,
  ClockIcon,
  BriefcaseIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  ArrowUpTrayIcon,
  ChatBubbleLeftRightIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

type JobWithTags = Job & { tags: string[] };

export const metadata: Metadata = buildMetadata({
  title: 'Careers | Join Elite Tech Teams at Bytzon',
  description: 'Join our innovative team of developers, designers, and AI experts. Explore exciting career opportunities, flexible remote roles, and grow your career with Bytzon.',
  canonical: 'https://www.bytzon.com/career',
  keywords: [
    'Tech jobs at Bytzon',
    'Software developer careers',
    'AI engineer opportunities',
    'Remote development jobs',
    'Work with Bytzon',
    'IT staffing careers',
  ],
});

export default async function CareerPage() {
  let jobsData: Job[] = [];
  try {
    jobsData = await prisma.job.findMany({
      orderBy: { createdAt: 'desc' }
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://www.bytzon.com/career/#webpage",
        "url": "https://www.bytzon.com/career",
        "name": "Careers at Bytzon",
        "description": "Join our innovative team of developers, designers, and AI experts.",
        "publisher": {
          "@id": "https://www.bytzon.com/#organization"
        }
      },
      {
        "@type": "ItemList",
        "name": "Career Opportunities",
        "description": "Active job openings at Bytzon",
        "itemListElement": jobsData.map((job, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "JobPosting",
            "@id": `https://www.bytzon.com/career/${job.id}/#jobposting`,
            "title": job.title,
            "description": job.description,
            "employmentType": job.type,
            "datePosted": job.createdAt.toISOString(),
            "jobLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": job.location,
                "addressCountry": "US"
              }
            },
            "hiringOrganization": {
              "@id": "https://www.bytzon.com/#organization"
            },
            "url": `https://www.bytzon.com/career/${job.id}`
          }
        }))
      }
    ]
  };

  return (
    <div className="bg-white">
      <JsonLd data={jsonLd} />

      {/* Hero section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-lightblue/20 via-white to-white overflow-hidden">
        <div className="absolute top-12 left-10 w-72 h-72 bg-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-[1.1] text-gray-900 tracking-tight">
              Build Your Future
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue to-purple">
                {" "}With Bytzon
              </span>
            </h1>
            <p className="text-lg sm:text-xl mb-8 leading-relaxed text-gray-600">
              {jobsData.length > 0
                ? "Join our team and explore current opportunities where your skills can make an impact."
                : "No open positions right now. Send your CV to contact@bytzon.com for consideration when a suitable role becomes available."}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href={jobsData.length > 0 ? "/career#jobs" : "mailto:contact@bytzon.com?subject=CV%20for%20future%20opportunities"} className="bg-gradient-to-r from-blue to-purple text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
                {jobsData.length > 0 ? "View Open Positions" : "Send Your CV"}
              </Link>
              <Link href="/about" className="bg-white border border-gray-250 text-gray-700 px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
                Learn About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Active Jobs Grid */}
      <section id="jobs" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-4">
              Active Job Listings
            </h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              {jobsData.length > 0
                ? "Explore our current openings and find the right role for your skills."
                : "No open positions right now. Send your CV to contact@bytzon.com."}
            </p>
          </div>

          {jobsData.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 border border-gray-150 rounded-2xl max-w-lg mx-auto">
              <p className="text-gray-500 text-sm">
                No open positions right now.{" "}
                <a className="font-semibold text-purple hover:underline" href="mailto:contact@bytzon.com?subject=CV%20for%20future%20opportunities">
                  Send your CV
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {jobsData.map((job) => (
                <div
                  key={job.id}
                  className="bg-white border border-gray-150 p-6 sm:p-8 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="bg-purple/5 text-purple text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-6 border border-purple/10">
                      {job.type}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-950 mb-2 group-hover:text-purple transition-colors duration-250 leading-tight">
                      {job.title}
                    </h3>

                    <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 mb-4">
                      <span className="text-purple">
                        {job.positions} position{parseInt(job.positions) !== 1 ? 's' : ''}
                      </span>
                      <span>•</span>
                      <span>{job.location}</span>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3 text-left">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6 min-h-[30px]">
                      {job.tags.map((tag: string, idx: number) => (
                        <span
                          key={idx}
                          className="bg-gray-50 text-gray-500 border border-gray-100 px-2.5 py-1 rounded-full text-[10px] font-bold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    <Link
                      href={`/career/${job.id}`}
                      className="flex-1 text-center bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 py-2.5 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/jobs?jobId=${job.id}&title=${encodeURIComponent(job.title)}`}
                      className="flex-1 text-center bg-gradient-to-r from-blue to-purple text-white py-2.5 font-bold text-xs sm:text-sm rounded-xl hover:shadow-md transition-all duration-200"
                    >
                      Apply
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Benefits section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-gray-50 px-4 sm:px-6 lg:px-8 border-t border-gray-150">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-4">
              Why Work With Us?
            </h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              At Bytzon, we believe in creating an environment where talent thrives.
              We offer competitive packages, flexible arrangements, and clear paths for professional advancement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Flex hours */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-blue/5 border border-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue">
                <ClockIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Flexible Hours</h3>
              <p className="text-gray-500 text-sm leading-relaxed">We value work-life balance and offer flexible working hours to help you perform at your best.</p>
            </div>

            {/* Health */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-purple/5 border border-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple">
                <ShieldCheckIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Health & Wellness</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Comprehensive support programs and wellness initiatives to prioritize your physical and mental health.</p>
            </div>

            {/* Growth */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-blue/5 border border-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue">
                <ChartBarIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Career Growth</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Structured learning plans, expert mentorship, and internal growth opportunities to build your mastery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6 lg:px-8 border-t border-gray-150">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight mb-4">
              How to Apply
            </h2>
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
              Our application process is designed to be simple, transparent, and respectful of your time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-purple/5 border border-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple">
                <ArrowUpTrayIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Submit Application</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Complete our straightforward online application form and upload your resume detailing your path.</p>
            </div>

            {/* Step 2 */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-blue/5 border border-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue">
                <ChatBubbleLeftRightIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Interview Process</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Participate in focused tech-stack reviews and culture sync calls with our engineering leaders.</p>
            </div>

            {/* Step 3 */}
            <div className="bg-white border border-gray-150 rounded-3xl p-8 text-center transition-all duration-300 hover:shadow-lg hover:shadow-purple/5 hover:border-purple/20">
              <div className="w-16 h-16 bg-purple/5 border border-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple">
                <RocketLaunchIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-950 mb-3">Offer & Onboarding</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Get a comprehensive offer proposal and launch into a streamlined workspace training flow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom banner */}
      <section className="bg-gradient-to-r from-blue via-brightpurple to-purple py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Start Your Journey?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Join our team of innovators and help us build solutions that transform industries.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <Link href={jobsData.length > 0 ? "/career#jobs" : "mailto:contact@bytzon.com?subject=CV%20for%20future%20opportunities"} className="bg-white text-purple px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-purple-50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
              {jobsData.length > 0 ? "Browse All Openings" : "Send Your CV"}
            </Link>
            <Link href="/contact" className="bg-white/10 border border-white/20 text-white px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-white/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}