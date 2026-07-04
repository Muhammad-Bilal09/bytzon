'use client';
import { useState } from 'react';
import railsLogo from '@/assets/tech_stack/Ruby_On_Rails_Logo.svg';
import nextjsLogo from '@/assets/tech_stack/next.js.png';
import nodejsLogo from '@/assets/tech_stack/Node.js_logo.svg';
// import flaskLogo from '@/assets/tech_stack/fl';
import reactLogo from '@/assets/tech_stack/React-icon.svg';
import vueLogo from '@/assets/tech_stack/Vue.js_Logo_2.svg';
import angularLogo from '@/assets/tech_stack/Angular_full_color_logo.svg';
import typescriptLogo from '@/assets/tech_stack/JavaScript-logo.png';
import figmaLogo from '@/assets/tech_stack/Figma-logo.svg';
// import adobexdLogo from '@/assets/';
// import sketchLogo from '@/assets/tech_stack/ske';
import photoshopLogo from '@/assets/tech_stack/Adobe_Photoshop_CC_icon.svg';
import postgresqlLogo from '@/assets/tech_stack/Postgresql_elephant.svg';
import mongodbLogo from '@/assets/tech_stack/monday.png';
// import redisLogo from '@/assets/tech_stack/ra';
import mysqlLogo from '@/assets/tech_stack/mysql.png';
// import jestLogo from '@/assets/tech_stack/je';
import cypressLogo from '@/assets/tech_stack/1_csQT-n_POQQTfDLywDEdQQ.png';
// import rspecLogo from '@/assets/tech_stack/re';
// import mochaLogo from '@/assets/tech-logos/mocha.png';
import dockerLogo from '@/assets/tech_stack/Docker_(container_engine)_logo.svg';
import kubernetesLogo from '@/assets/tech_stack/Kubernetes_logo_without_workmark.svg';
import githubActionsLogo from '@/assets/tech_stack/GitLab_logo.svg';
import jenkinsLogo from '@/assets/tech_stack/Jenkins_logo.svg';
import awsLogo from '@/assets/tech_stack/Amazon_Web_Services_Logo.svg';
import herokuLogo from '@/assets/tech_stack/05GF8sMpHfawiyKgGnrgf7X-8.webp';
// import vercelLogo from '@/assets/tech_stack/';
import googleCloudLogo from '@/assets/tech_stack/googleCloud.png';
import Image from 'next/image';

interface TechItem {
  name: string;
  logo: any;
  trained: boolean;
}

interface TechStacks {
  [key: string]: TechItem[];
}

export default function TechStackSection() {
  const [openCategory, setOpenCategory] = useState<string | null>('Backend Development');

  const categories: string[] = ['Backend Development', 'Frontend Development', 'UI/UX Design', 'Database Solutions', 'Testing Tools', 'DevOps & CI/CD', 'Cloud Platforms'];

  const techStacks: TechStacks = {
    'Backend Development': [
      { name: 'Ruby on Rails', logo: railsLogo, trained: true },
      { name: 'Next.js', logo: nextjsLogo, trained: true },
      { name: 'Node.js', logo: nodejsLogo, trained: true },
      //   { name: 'Flask', logo: flaskLogo, trained: true }
    ],
    'Frontend Development': [
      { name: 'React.js', logo: reactLogo, trained: true },
      { name: 'Vue.js', logo: vueLogo, trained: true },
      { name: 'Angular', logo: angularLogo, trained: true },
      { name: 'TypeScript', logo: typescriptLogo, trained: true }
    ],
    'UI/UX Design': [
      { name: 'Figma', logo: figmaLogo, trained: true },
      //   { name: 'Adobe XD', logo: adobexdLogo, trained: true },
      //   { name: 'Sketch', logo: sketchLogo, trained: true },
      { name: 'Photoshop', logo: photoshopLogo, trained: true }
    ],
    'Database Solutions': [
      { name: 'PostgreSQL', logo: postgresqlLogo, trained: true },
      { name: 'MongoDB', logo: mongodbLogo, trained: true },
      //   { name: 'Redis', logo: redisLogo, trained: true },
      { name: 'MySQL', logo: mysqlLogo, trained: true }
    ],
    'Testing Tools': [
      //   { name: 'Jest', logo: jestLogo, trained: true },
      { name: 'Cypress', logo: cypressLogo, trained: true },
      //   { name: 'RSpec', logo: rspecLogo, trained: true },
      //   { name: 'Mocha', logo: mochaLogo, trained: true }
    ],
    'DevOps & CI/CD': [
      { name: 'Docker', logo: dockerLogo, trained: true },
      { name: 'Kubernetes', logo: kubernetesLogo, trained: true },
      { name: 'GitHub Actions', logo: githubActionsLogo, trained: true },
      { name: 'Jenkins', logo: jenkinsLogo, trained: true }
    ],
    'Cloud Platforms': [
      { name: 'AWS', logo: awsLogo, trained: true },
      { name: 'Heroku', logo: herokuLogo, trained: true },
      //   { name: 'Vercel', logo: vercelLogo, trained: true },
      { name: 'Google Cloud', logo: googleCloudLogo, trained: true }
    ]
  };

  const toggleCategory = (category: string) => {
    setOpenCategory(openCategory === category ? null : category);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-pale-purple via-white to-softpurple py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-purple mb-4 sm:mb-6">
            Professional Tech Stack for Software Development
          </h2>
          <p className="text-black text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Our expert software development team combines cutting-edge technologies with skilled professionals to deliver high-performance solutions, ensuring constant performance, security, and uncompromising quality for startups and enterprises.
          </p>
        </div>

        <div className="lg:hidden space-y-4">
          {categories.map((category) => (
            <div
              key={category}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => toggleCategory(category)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    {/* <span className="text-green-600 font-semibold">✓</span> */}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">{category}</span>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${openCategory === category ? 'rotate-180' : ''
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openCategory === category && (
                <div className="px-6 pb-6 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4">
                    {techStacks[category].map((tech: TechItem, index: number) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 p-4 flex flex-col items-center justify-center transition-all duration-200 hover:border-purple hover:shadow-md"
                      >
                        <div className="w-12 h-12 mb-3 flex items-center justify-center">
                          <Image
                            src={tech.logo}
                            alt={tech.name}
                            width={48}
                            height={48}
                            className="object-contain"
                          />
                        </div>
                        <p className="text-base font-semibold text-gray-900 text-center mb-2">{tech.name}</p>
                        {tech.trained && (
                          <div className="w-5 h-5 bg-gradient-to-r from-purple to-brightpurple rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 sticky top-8">
              <div className="space-y-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setOpenCategory(category)}
                    className={`
                      w-full text-left px-6 py-4 rounded-xl text-base font-semibold transition-all duration-300
                      flex items-center justify-between group
                      ${openCategory === category
                        ? 'bg-gradient-to-r from-purple to-brightpurple text-white shadow-lg transform scale-105'
                        : 'text-gray-700 hover:bg-softpurple hover:text-purple hover:shadow-md'
                      }
                    `}
                  >
                    <span>{category}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      {/* <span className="text-green-600 font-semibold">✓</span> */}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {openCategory && (
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-200">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {openCategory}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {techStacks[openCategory].map(tech => tech.name).join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-semibold">✓ All Trained</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                  {techStacks[openCategory].map((tech: TechItem, index: number) => (
                    <div
                      key={index}
                      className="group cursor-pointer"
                    >
                      <div className="
                        w-full aspect-square bg-gradient-to-br from-white to-gray-50 rounded-2xl
                        border-2 border-gray-200 hover:border-purple
                        flex flex-col items-center justify-center
                        transition-all duration-300 ease-out
                        hover:shadow-xl hover:scale-105
                        relative overflow-hidden
                      ">
                        {tech.trained && (
                          <div className="absolute top-3 right-3">
                            <div className="w-6 h-6 bg-gradient-to-r from-purple to-brightpurple rounded-full flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                            </div>
                          </div>
                        )}

                        <div className="w-16 h-16 mb-4 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                          <Image
                            src={tech.logo}
                            alt={tech.name}
                            width={64}
                            height={64}
                            className="object-contain"
                          />
                        </div>

                        <p className="text-lg font-bold text-gray-900 text-center px-2">
                          {tech.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">


                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}