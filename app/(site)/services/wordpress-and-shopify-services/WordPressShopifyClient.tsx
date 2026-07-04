'use client';

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import WordPressShopifyHero from '@/assets/services/wordpress-and-shopify.png';
import wordpressAbout from '@/assets/services/wordpressabout.png';
import shopifyAbout from '@/assets/services/shopifyabout.png';
import wordpressServices from '@/assets/services/wordpressservices.png';
import shopifyServices from '@/assets/services/shopify services.jpeg';
import developmentProcess from '@/assets/services/wordpress-and-shopify.png';
import StaticImagesSlider from '@/app/components/ImageSilder/StaticImagesSlider';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';
import 'animate.css';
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

const WordPressShopifyClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: section4Ref, isVisible: section4Visible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const wordpressServicesList = [
        'Custom WordPress Theme Development',
        'WordPress Plugin Development',
        'WooCommerce E-commerce Solutions',
        'WordPress Website Maintenance',
        'WordPress Migration & Optimization',
        'WordPress Security Hardening',
        'Multisite Network Development',
        'WordPress API Integration'
    ];

    const shopifyServicesList = [
        'Custom Shopify Theme Development',
        'Shopify App Development',
        'Shopify Store Setup & Configuration',
        'E-commerce Migration to Shopify',
        'Shopify Plus Development',
        'Payment Gateway Integration',
        'Third-party API Integration',
        'Shopify Store Optimization'
    ];

    const wordpressFeatures = [
        'Fully responsive and mobile-friendly designs',
        'SEO-optimized WordPress architecture',
        'Fast loading speeds and performance optimization',
        'Custom functionality with tailored plugins',
        'E-commerce integration with WooCommerce',
        'Regular security updates and monitoring',
        'Content management system training',
        'Ongoing support and maintenance'
    ];

    const shopifyFeatures = [
        'Mobile-first responsive design',
        'SEO-optimized store structure',
        'Fast loading speeds and performance',
        'Secure payment gateway integration',
        'Inventory and order management',
        'Multi-channel selling capabilities',
        'Advanced analytics and reporting',
        '24/7 store maintenance and support'
    ];

    const process = [
        'Requirement Analysis & Planning',
        'Design & Development',
        'Integration & Customization',
        'Testing & Quality Assurance',
        'Launch & Ongoing Support'
    ];

    return (
        <div className="">
            <SerivesHeroSection
                title="Premier WordPress & Shopify Company"
                description={<>
                    GenSols Technologies is a premier
                    <span className="text-darkpurple font-bold mr-1"> Web development company </span>. We specialize in engineering high-performance WordPress CMS solutions and high-converting Shopify stores. Whether you need an enterprise-grade content management system or a robust e-commerce platform, our elite developers build solutions that drive your business growth.
                </>}
                buttonText="Consult Our Experts"
                buttonLink="/contact"
                heroImage={WordPressShopifyHero}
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
                                    src={wordpressAbout}
                                    alt="Custom WordPress CMS Solutions"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Custom WordPress Development Company
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                WordPress powers over 40% of all websites on the internet, and for good reason.
                                Its flexibility, scalability, and user-friendly interface make it the perfect
                                platform for businesses of all sizes.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                From custom theme development and plugin creation to e-commerce solutions
                                and enterprise-level installations, we build WordPress websites that perform
                                exceptionally well and grow with your business.
                            </p>
                            <div className={`mt-8 ${section1Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section1Visible ? '0.6s' : '0s' }}>
                                <Btn
                                    label="Explore WordPress"
                                    link="/services/wordpress-development"
                                    backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ProjectsSection />

            {/* Section 2: WordPress Services */}
            <section
                ref={section2Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={section2Visible ? 'animate__animated animate__fadeInLeft' : ''}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section2Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                WordPress Services
                            </h2>
                            <div className="space-y-4">
                                {wordpressServicesList.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section2Visible ? `${index * 0.1}s` : '0s' }}
                                    >
                                        <div className="flex-shrink-0 mt-1 p-2 bg-blue-600 rounded-lg group-hover:bg-blue-800 group-hover:scale-110 transition-all duration-300 transform">
                                            <CheckIcon width={20} height={20} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-blue-600 transition-colors duration-300 font-medium">
                                            {service}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`flex justify-center ${section2Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={wordpressServices}
                                    alt="Full WordPress Support and Maintenance"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 3: About Shopify Development */}
            <section
                ref={section3Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={`order-2 lg:order-1 flex justify-center ${section3Visible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={shopifyAbout}
                                    alt="High-Converting Shopify Stores"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section3Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Elite Shopify Development Company
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.2s' : '0s' }}>
                                Shopify is the leading e-commerce platform that powers over 1.7 million businesses
                                worldwide. Its robust features, scalability, and ease of use make it the perfect
                                choice for businesses looking to establish or grow their online presence.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.4s' : '0s' }}>
                                Our Shopify development team specializes in creating custom, high-performing
                                e-commerce stores that not only look great but also convert visitors into
                                customers and drive sales growth.
                            </p>
                            <div className={`mt-8 ${section3Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section3Visible ? '0.6s' : '0s' }}>
                                <Btn
                                    label="Explore Shopify"
                                    link="/services/shopify-development"
                                    backgroundClass="bg-purple text-white border-2 border-purple hover:bg-white hover:text-purple hover:scale-105 transition-transform"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 4: Shopify Services */}
            <section
                ref={section4Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={section4Visible ? 'animate__animated animate__fadeInLeft' : ''}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section4Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Shopify Services
                            </h2>
                            <div className="space-y-4">
                                {shopifyServicesList.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section4Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section4Visible ? `${index * 0.1}s` : '0s' }}
                                    >
                                        <div className="flex-shrink-0 mt-1 p-2 bg-green-600 rounded-lg group-hover:bg-green-800 group-hover:scale-110 transition-all duration-300 transform">
                                            <CheckIcon width={20} height={20} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-green-600 transition-colors duration-300 font-medium">
                                            {service}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={`flex justify-center ${section4Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={shopifyServices}
                                    alt="Shopify E-commerce Expert Guidance"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 5: Features Comparison */}
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section4Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Platform Features
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        {/* WordPress Features */}
                        <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${section4Visible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <h3 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-6 text-center">WordPress Features</h3>
                            <div className="space-y-4">
                                {wordpressFeatures.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 group"
                                    >
                                        <div className="flex-shrink-0 mt-1 p-1 bg-blue-600 rounded-full group-hover:scale-110 transition-transform duration-300">
                                            <CheckIcon width={16} height={16} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-blue-600 transition-colors duration-300">
                                            {feature}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shopify Features */}
                        <div className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${section4Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h3 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6 text-center">Shopify Features</h3>
                            <div className="space-y-4">
                                {shopifyFeatures.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 group"
                                    >
                                        <div className="flex-shrink-0 mt-1 p-1 bg-green-600 rounded-full group-hover:scale-110 transition-transform duration-300">
                                            <CheckIcon width={16} height={16} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-green-600 transition-colors duration-300">
                                            {feature}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 6: Development Process */}
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={`flex justify-center ${ctaVisible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={developmentProcess}
                                    alt="CMS Development Lifecycle and Roadmap"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`${ctaVisible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${ctaVisible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our Development Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                                Whether it&apos;s WordPress or Shopify, we follow a systematic development process
                                that ensures your project is delivered on time, within budget, and to the highest quality standards.
                            </p>
                            <div className="space-y-4">
                                {process.map((step, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${ctaVisible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: ctaVisible ? `${index * 0.15 + 0.4}s` : '0s' }}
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
                        Scale Your Business with Expert CMS & E-commerce
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Whether you need a custom WordPress website or a high-converting Shopify store,
                        our expert team is ready to bring your vision to life and help your business thrive online.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                            <Btn
                                label="contact us"
                                link="/contact"
                                backgroundClass="bg-purple text-white border-2 border-purple hover:bg-white hover:text-purple hover:scale-105 transition-transform"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WordPressShopifyClient;
