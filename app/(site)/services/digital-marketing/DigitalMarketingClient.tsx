'use client';
import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import DigitalMarketingHero from '@/assets/services/digital_marketing.png';
import digitalMarketingAbout from '@/assets/services/digital marketing about.png';
import digitalMarketingServices from '@/assets/services/digitalmarketingservices.png';
import digitalMarketingProcess from '@/assets/services/digital marketing process.webp';
import StaticImagesSlider from '@/app/components/ImageSilder/StaticImagesSlider';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';
import 'animate.css';
import ads from "@/assets/tech_stack/ads.png"
import youtube from "@/assets/tech_stack/youtube.avif"
import pinterest from "@/assets/tech_stack/pinterest.webp"
import tiktok from "@/assets/tech_stack/tik tok.png"
import email from "@/assets/tech_stack/email.png"
import linkdin from "@/assets/tech_stack/linkdin.svg"
import facebook from "@/assets/tech_stack/facebook.svg"
import twiter from "@/assets/tech_stack/twitter.avif"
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

const DigitalMarketingClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const services = [
        'Search Engine Optimization (SEO)',
        'Social Media Marketing (SMM)',
        'Pay-Per-Click (PPC) Advertising',
        'Content Marketing & Strategy',
        'Email Marketing Campaigns',
        'Conversion Rate Optimization (CRO)',
        'Online Reputation Management (ORM)',
        'Analytics & Performance Reporting'
    ];

    const strategies = [
        'Data-driven marketing strategies',
        'Target audience analysis and segmentation',
        'Multi-channel campaign management',
        'Real-time performance monitoring',
        'Conversion rate optimization',
        'Brand awareness and reputation management',
        'ROI-focused campaign planning',
        'Continuous optimization and A/B testing'
    ];

    const process = [
        'Strategy Development & Goal Setting',
        'Audience Research & Market Analysis',
        'Campaign Planning & Content Creation',
        'Implementation & Optimization',
        'Performance Analysis & Reporting'
    ];

    const platforms = [
        {
            name: 'Google Ads',
            image: ads,
            description: 'Search, Display, and Video advertising'
        },
        {
            name: 'Facebook & Instagram',
            image: facebook,
            description: 'Social media advertising and engagement'
        },
        {
            name: 'LinkedIn',
            image: linkdin,
            description: 'B2B marketing and professional networking'
        },
        {
            name: 'Twitter',
            image: twiter,
            description: 'Real-time engagement and brand conversations'
        },
        {
            name: 'TikTok',
            image: tiktok,
            description: 'Short-form video content and viral marketing'
        },
        {
            name: 'YouTube',
            image: youtube,
            description: 'Video marketing and brand storytelling'
        },
        {
            name: 'Pinterest',
            image: pinterest,
            description: 'Visual discovery and inspiration marketing'
        },
        {
            name: 'Email Marketing',
            image: email,
            description: 'Direct customer communication and nurturing'
        }
    ];

    return (
        <div className="">
            <SerivesHeroSection
                title="Professional Digital Marketing Services"
                description={<>
                    GenSols Technologies is a premier
                    <span className="text-darkpurple font-bold mr-1"> digital marketing company </span>. We drive exponential business growth through data-driven strategies, SEO excellence, and targeted performance marketing. Our comprehensive digital solutions are engineered to increase your online visibility, engage your elite audience, and deliver measurable ROI.
                </>}
                buttonText="Consult Our Experts"
                buttonLink="/contact"
                heroImage={DigitalMarketingHero}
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
                            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={digitalMarketingAbout}
                                    alt="About Digital Marketing"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                    priority
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Strategic Digital Marketing & Growth
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                In today&apos;s digital landscape, having a strong online presence is crucial for business success.
                                Our digital marketing services are designed to help you reach your target audience, build brand
                                awareness, and drive conversions through strategic, data-driven approaches.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                We combine creativity with analytics to create marketing campaigns that deliver real results.
                                From SEO and social media to PPC and content marketing, we have the expertise to elevate your
                                digital presence and achieve your business objectives.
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
                                Our Digital Marketing Services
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
                        <div className={`flex justify-center ${section2Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={digitalMarketingServices}
                                    alt="Our Digital Marketing Services"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section2Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Our Marketing Strategies
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {strategies.map((strategy, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section2Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="flex-shrink-0 mt-1 p-1 bg-green-500 rounded-full group-hover:scale-110 transition-transform duration-300">
                                    <CheckIcon width={16} height={16} className="text-white" />
                                </div>
                                <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium">
                                    {strategy}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section2Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Marketing Platforms We Master
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
                        {platforms.map((platform, index) => (
                            <div
                                key={platform.name}
                                className={`flex flex-col items-center justify-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section2Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="relative w-20 h-20 mb-4 flex items-center justify-center bg-gray-100 rounded-full p-2 overflow-hidden">
                                    <Image
                                        src={platform.image}
                                        alt={platform.name}
                                        fill
                                        sizes="80px"
                                        className="object-contain p-2"
                                    />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 text-center group-hover:text-darkpurple transition-colors duration-300 mb-2">
                                    {platform.name}
                                </h3>
                                <p className="text-sm text-gray-600 text-center">
                                    {platform.description}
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
                            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={digitalMarketingProcess}
                                    alt="Our Digital Marketing Process"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section3Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our Digital Marketing Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.2s' : '0s' }}>
                                We follow a structured, data-driven approach to digital marketing
                                that ensures your campaigns are strategic, measurable, and aligned
                                with your business goals.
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
                                    label="Start Your Campaign"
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
                        Dominant Digital Presence & ROI Optimization
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Lets collaborate to create powerful digital marketing campaigns that increase your visibility,
                        engage your audience, and drive measurable business growth.
                    </p>
                    <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                        <Btn
                            label="Contact us"
                            link="/contact"
                            backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DigitalMarketingClient;
