"use client";

import { Disclosure } from '@headlessui/react'
import { ChevronUpIcon } from '@heroicons/react/20/solid'

const FAQ = () => {
    return (
        <div id="faq-section" className='mx-auto max-w-7xl py-20 px-6 sm:px-12 lg:py-24 lg:px-16 bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] rounded-3xl my-24 shadow-2xl relative overflow-hidden border border-white/5'>
            {/* Glowing tech orbs */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

            {/* FAQ Schema for SEO */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "Do you provide custom software development services?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes, as a leading custom software development company, Bytzon specializes in bespoke software development services including custom web application development, mobile app development, enterprise software solutions, and AI integration. We collaborate closely with startups and businesses to understand their unique requirements and deliver tailored software solutions that drive business growth and enhance user experiences."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What technologies do you specialize in?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Our expert software development team specializes in cutting-edge technologies including React for web development, Node.js and Python for backend services, .NET for enterprise applications, cloud platforms like AWS and Azure, mobile app development with React Native and Flutter, database design and management, AI/ML integration for intelligent solutions, and DevOps practices for seamless deployment. We stay current with the latest industry trends to deliver modern, scalable software solutions for startups and businesses."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long does it take to develop a software solution?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Software development timelines vary based on project complexity, from 2-4 weeks for simple mobile apps or web applications to 3-6 months for complex enterprise software solutions. As a professional software development company, we provide detailed project timelines during our initial consultation and follow agile development methodologies to ensure efficient delivery while maintaining high quality standards for our clients."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Where is Bytzon registered?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Bytzon is registered as a Limited Liability Company in the United States, providing professional software development services worldwide. We operate with full legal compliance and adhere to all applicable business regulations, ensuring trustworthy and reliable service for startups and businesses seeking custom software solutions."
                                }
                            }
                        ]
                    })
                }}
            />

            <div className="text-center mb-12">
                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight'>
                    Frequently Asked Questions
                </h2>
            </div>

            <div className="w-full max-w-4xl mx-auto space-y-6">

                {/* Q1 */}
                <div className="rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md p-6 hover:bg-white/8 hover:border-white/12 transition-all duration-300">
                    <Disclosure>
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between items-center text-left text-lg sm:text-xl font-bold text-white focus:outline-none">
                                    <span>Do you provide custom software development services?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''} h-6 w-6 text-purple`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="pt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Yes, as a leading custom software development company, Bytzon specializes in bespoke software development services including custom web application development, mobile app development, enterprise software solutions, and AI integration. We collaborate closely with startups and businesses to understand their unique requirements and deliver tailored software solutions that drive business growth and enhance user experiences.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

                {/* Q2 */}
                <div className="rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md p-6 hover:bg-white/8 hover:border-white/12 transition-all duration-300">
                    <Disclosure as="div">
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between items-center text-left text-lg sm:text-xl font-bold text-white focus:outline-none">
                                    <span>What technologies do you specialize in?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''} h-6 w-6 text-purple`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="pt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Our expert software development team specializes in cutting-edge technologies including React for web development, Node.js and Python for backend services, .NET for enterprise applications, cloud platforms like AWS and Azure, mobile app development with React Native and Flutter, database design and management, AI/ML integration for intelligent solutions, and DevOps practices for seamless deployment. We stay current with the latest industry trends to deliver modern, scalable software solutions for startups and businesses.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

                {/* Q3 */}
                <div className="rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md p-6 hover:bg-white/8 hover:border-white/12 transition-all duration-300">
                    <Disclosure as="div">
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between items-center text-left text-lg sm:text-xl font-bold text-white focus:outline-none">
                                    <span>How long does it take to develop a software solution?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''} h-6 w-6 text-purple`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="pt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Software development timelines vary based on project complexity, from 2-4 weeks for simple mobile apps or web applications to 3-6 months for complex enterprise software solutions. As a professional software development company, we provide detailed project timelines during our initial consultation and follow agile development methodologies to ensure efficient delivery while maintaining high quality standards for our clients.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

                {/* Q4 */}
                <div className="rounded-2xl bg-white/5 border border-white/8 backdrop-blur-md p-6 hover:bg-white/8 hover:border-white/12 transition-all duration-300">
                    <Disclosure as="div">
                        {({ open }) => (
                            <>
                                <Disclosure.Button className="flex w-full justify-between items-center text-left text-lg sm:text-xl font-bold text-white focus:outline-none">
                                    <span>Where is Bytzon registered?</span>
                                    <ChevronUpIcon
                                        className={`${open ? 'rotate-180 transform' : ''} h-6 w-6 text-purple`}
                                    />
                                </Disclosure.Button>
                                <Disclosure.Panel className="pt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
                                    Bytzon is registered as a Limited Liability Company in the United States, providing professional software development services worldwide. We operate with full legal compliance and adhere to all applicable business regulations, ensuring trustworthy and reliable service for startups and businesses seeking custom software solutions.
                                </Disclosure.Panel>
                            </>
                        )}
                    </Disclosure>
                </div>

            </div>
        </div>
    )
}

export default FAQ;