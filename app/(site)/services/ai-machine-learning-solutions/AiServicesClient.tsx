'use client';

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import AiImage from '@/assets/services/ai.svg';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import aiServicesOne from '@/assets/services/aiservicesone.png';
import aiServicesTwo from '@/assets/services/aiservicestwo.png';
import aiServicesThree from '@/assets/services/aiservicesthree.png';
import StaticImagesSlider from '@/app/components/ImageSilder/StaticImagesSlider';
import 'animate.css';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';

const useScrollAnimation = () => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

const AiServicesClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const services = [
        'Custom AI and Machine Learning model development',
        'Natural Language Processing (NLP) solutions',
        'AI-powered automation and process optimization',
        'Predictive analytics and data insights',
    ];

    const process = [
        'Data Collection and Preprocessing',
        'Model Training and Optimization',
        'Algorithm Testing and Validation',
        'Deployment and Continuous Monitoring',
    ];

    return (
        <div className="">
            <style>{`
        .animate-on-scroll {
          animation-duration: 0.8s;
          animation-fill-mode: both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-on-scroll {
            animation: none;
          }
        }
      `}</style>

            <SerivesHeroSection
                title="Enterprise AI & Machine Learning Solutions"
                description={<>
                    GenSols Technologies is a premier
                    <span className="text-darkpurple font-bold mr-1"> AI development company </span>. We specialize in engineering intelligent, custom AI and machine learning solutions that transform businesses. From predictive analytics to NLP and automated process optimization, our elite AI engineers deliver high-impact results for scaling organizations.
                </>}
                buttonText="Consult Our AI Experts"
                buttonLink="/contact"
                heroImage={AiImage}
                staticImages={[]}
            />
            <StaticImagesSlider />
            <section
                ref={section1Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={`order-2 lg:order-1 flex justify-center ${section1Visible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <div className={`relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl`}>
                                <Image
                                    src={aiServicesOne}
                                    alt="About AI Development"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                    priority
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Custom AI Development & Strategy
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                Our team of AI experts creates innovative and intelligent
                                solutions that empower businesses to make data-driven decisions
                                and automate complex tasks. We specialize in building custom AI
                                applications with machine learning, natural language processing,
                                and predictive analytics to solve your most pressing business
                                challenges.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                Whether you need AI-powered chatbots, recommendation systems, or
                                advanced data analysis tools, we have the expertise to bring your
                                vision to life using cutting-edge technologies.
                            </p>
                            <div className={`mt-8 ${section1Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section1Visible ? '0.6s' : '0s' }}>
                                <Btn
                                    label="Explore More"
                                    link="/services"
                                    backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ProjectsSection />
            <section
                ref={section2Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={section2Visible ? 'animate__animated animate__fadeInLeft' : ''}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section2Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our Core AI Services
                            </h2>
                            <div className="space-y-4">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section2Visible ? `${index * 0.15}s` : '0s' }}
                                    >
                                        <div className="flex-shrink-0 mt-1 p-2 bg-darkpurple rounded-lg group-hover:bg-black group-hover:scale-110 transition-all duration-300 transform">
                                            <CheckIcon width={20} height={20} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium">
                                            {service}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className={`mt-8 ${section2Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section2Visible ? '0.6s' : '0s' }}>
                                <Btn
                                    label="Get Started"
                                    link="/contact"
                                    backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>
                        <div className={`flex justify-center ${section2Visible ? 'animate__animated animate__fadeInRight animate__delay-1s' : ''}`}>
                            <div className={`relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl`}>
                                <Image
                                    src={aiServicesTwo}
                                    alt="Our AI Services"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section
                ref={section3Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={`order-2 lg:order-1 flex justify-center ${section3Visible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex justify-center items-center bg-white">
                                <Image
                                    src={aiServicesThree}
                                    alt="AI Development Process"
                                    width={800}
                                    height={600}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section3Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our AI Development Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.2s' : '0s' }}>
                                From ideation to deployment, we follow a proven process to ensure
                                your AI solutions are built efficiently, effectively, and with the
                                highest standards of quality.
                            </p>
                            <div className="space-y-4">
                                {process.map((step, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section3Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section3Visible ? `${index * 0.15 + 0.4}s` : '0s' }}
                                    >
                                        <div className="flex-shrink-0 mt-1 min-w-fit px-3 py-2 bg-darkpurple text-white rounded-lg font-bold text-sm group-hover:bg-black group-hover:scale-110 transition-all duration-300 transform">
                                            {index + 1}
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium pt-1">
                                            {step}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className={`mt-8 ${section3Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section3Visible ? '0.8s' : '0s' }}>
                                <Btn
                                    label="Start Your Project"
                                    link="/contact"
                                    backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                ref={ctaRef}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl mx-4 sm:mx-6 lg:mx-8"
            >
                <div className={`max-w-4xl mx-auto text-center ${ctaVisible ? 'animate__animated animate__zoomIn' : ''}`}>
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 lg:mb-6 ${ctaVisible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Scale Your Business with Enterprise AI
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Lets collaborate to build intelligent solutions that drive innovation and deliver measurable results for your organization.
                    </p>
                    <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                        <Btn
                            label="Contact Our Team"
                            link="/contact"
                            backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AiServicesClient;
