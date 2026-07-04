'use client';

import {
  CheckBadgeIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  HeartIcon,
} from '@heroicons/react/24/outline';

const AboutSection = () => {
  const achievements = [
    {
      icon: CheckBadgeIcon,
      title: "100+ Successful Projects",
      description: "Proven track record of delivering high-impact custom software solutions and digital products across diverse industries including healthcare, finance, and e-commerce."
    },
    {
      icon: LightBulbIcon,
      title: "Strategic Innovation",
      description: "Combining technical excellence in software development with business insight to drive real results and measurable ROI for our clients."
    },
    {
      icon: RocketLaunchIcon,
      title: "End-to-End Partnership",
      description: "From concept to launch and beyond, we're with you every step of the software development lifecycle as your trusted technology partner."
    },
    {
      icon: HeartIcon,
      title: "Client-First Approach",
      description: "Consistently rated 5-star for our commitment to client success, satisfaction, and delivering exceptional software development services."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background glow orbs */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
            Software Development & AI Solutions Agency
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Bytzon is a results-driven software engineering agency delivering next-generation digital products, custom software development, mobile app engineering, and innovative AI integrations with precision, reliability, and unparalleled expertise.
          </p>
        </div>

        {/* Main Story */}
        <div className="mb-24">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-150 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple/5 rounded-full blur-3xl"></div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-8 text-center">
                Our Commitment to Excellence
              </h3>
              <div className="space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">
                <p>
                  At Bytzon, we transcend traditional software development by engineering custom software solutions, hybrid and native mobile apps, web applications, and enterprise systems that solve complex business challenges and drive measurable impact.
                  Our core mission is simple: generating and launching high-caliber technical solutions that
                  propel businesses forward in an increasingly digital world through innovative technology and strategic transformation.
                </p>
                <p>
                  With <span className="font-semibold text-purple">100+ successfully delivered projects</span> and a consistent track record of excellence,
                  we&apos;ve established ourselves as trusted technology partners for startups seeking
                  market entry, scale-ups accelerating growth, and enterprises driving digital
                  transformation with cutting-edge software development and IT consulting services.
                </p>
                <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue to-purple text-center py-4">
                  We do more than write code — we engineer success, solve complex problems,
                  and bring visionary ideas to life with strategic insight, technical excellence, and comprehensive software development services for modern businesses.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 mb-4">
              Why Partner With Bytzon
            </h3>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Building lasting relationships through exceptional delivery and strategic partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="text-center group bg-white border border-gray-150 rounded-2xl p-6 hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue to-purple rounded-xl flex items-center justify-center mx-auto mb-5 text-white shadow-md group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-950 mb-2">
                    {achievement.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;