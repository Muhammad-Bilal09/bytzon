'use client';

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import Saasimage from '@/assets/services/sasshero.png';
import saasimageone from '@/assets/services/saasserviceone.jpeg';
import saasimagetwo from '@/assets/saasservicetwo.jpg';
import saasProcess from '@/assets/services/saas.webp';
import StaticImagesSlider from '@/app/components/ImageSilder/StaticImagesSlider';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';
import aws from "@/assets/tech_stack/Amazon_Web_Services_Logo.svg"
import nodejs from "@/assets/tech_stack/Node.js_logo.svg"
import graphql from "@/assets/tech_stack/GraphQL_Logo.svg"
import python from "@/assets/tech_stack/Django_logo.svg"

import 'animate.css';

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

const techStack = [
    {
        name: 'AWS Cognito',
        imageSrc: aws,
    },
    {
        name: 'NodeJS',
        imageSrc: nodejs,
    },
    {
        name: 'Python Django',
        imageSrc: python,
    },
    {
        name: 'GraphQL',
        imageSrc: graphql,
    },
];

const SaasProductClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: techStackRef, isVisible: techStackVisible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const services = [
        'Custom SaaS Application Development',
        'Cloud-based SaaS Solutions',
        'Multi-tenant Architecture',
        'Subscription & Billing Management',
        'API Development & Integration',
        'Data Analytics & Reporting Dashboard',
        'Security & Compliance Implementation',
        'Scalable Infrastructure Setup'
    ];

    const features = [
        'Real-time data analytics and reporting',
        'Cloud-based access from anywhere, anytime',
        'Customizable dashboards and user interfaces',
        'Seamless integration with third-party apps',
        'Scalable infrastructure to grow with your business',
        'Automated billing and subscription management',
        'Enterprise-grade security and compliance',
        '24/7 monitoring and support'
    ];

    const process = [
        'Requirement Analysis & Planning',
        'UI/UX Design & Prototyping',
        'Development & Integration',
        'Testing, Security & Deployment',
        'Maintenance & Continuous Improvement'
    ];

    return (
        <div className="">
            <SerivesHeroSection
                title="SaaS Application Development Company"
                description={<>
                    As a leading
                    <span className="text-darkpurple font-bold mr-1"> SaaS development company</span>, Gensols Technologies transforms businesses with intelligent, custom SaaS solutions that drive growth and efficiency. Our elite SaaS architecture is engineered to optimize operations, enhance customer experiences, and provide unprecedented scalability for modern enterprises.
                </>}
                buttonText="Consult Our Experts"
                buttonLink="/contact"
                heroImage={Saasimage}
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
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={saasimageone}
                                    alt="Custom SaaS Development Expertise"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Custom SaaS Development & Architecture
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                Our Software-as-a-Service (SaaS) platform offers a scalable and
                                secure solution designed to meet the needs of businesses across
                                various industries. With features like real-time analytics,
                                seamless integrations, and user-friendly interfaces, our SaaS
                                product helps you optimize operations and improve efficiency.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                Whether you&apos;re looking to enhance collaboration, automate
                                workflows, or gain insights into your data, our SaaS platform
                                offers the tools you need to grow your business and stay ahead of
                                the competition.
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
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section2Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Enterprise SaaS Solution Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section2Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="flex-shrink-0 mt-1 p-1 bg-green-500 rounded-full group-hover:scale-110 transition-transform duration-300">
                                    <CheckIcon width={16} height={16} className="text-white" />
                                </div>
                                <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium">
                                    {feature}
                                </p>
                            </div>
                        ))}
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
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={saasProcess}
                                    alt="SaaS Platform Development Process"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section3Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our SaaS Development Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.2s' : '0s' }}>
                                From concept to deployment and beyond, we follow a comprehensive
                                SaaS development process that ensures your application is robust,
                                scalable, and perfectly aligned with your business objectives.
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
                ref={techStackRef}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${techStackVisible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Powering Innovation: Our Cutting-Edge Technology Stack
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                        {techStack.map((tech, index) => (
                            <div
                                key={tech.name}
                                className={`flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group ${techStackVisible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: techStackVisible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
                                    <Image
                                        src={tech.imageSrc}
                                        alt={tech.name}
                                        width={80}
                                        height={80}
                                        className="object-contain group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 text-center group-hover:text-darkpurple transition-colors duration-300">
                                    {tech.name}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section
                ref={ctaRef}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-3xl mx-4 sm:mx-6 lg:mx-8"
            >
                <div className={`max-w-4xl mx-auto text-center ${ctaVisible ? 'animate__animated animate__zoomIn' : ''}`}>
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 lg:mb-6 ${ctaVisible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Ready to Build Your SaaS Platform?
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Lets collaborate to create a powerful SaaS solution that transforms your business operations,
                        enhances customer experiences, and drives sustainable growth.
                    </p>
                    <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                        <Btn
                            label="Contact Our SaaS Team"
                            link="/contact"
                            backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SaasProductClient;
