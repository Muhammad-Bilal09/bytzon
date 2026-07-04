'use client';

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import ServiceHeroImage from '@/assets/services/heroimageblockchain.png';
import blockchainService from '@/assets/services/aboutblockchain.png';
import coreBlockchain from '@/assets/services/coreblockchain.png';
import blockchainProcess from '@/assets/services/blockchainprocess.webp';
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

const BlockchainClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const services = [
        'Smart Contract Development & Auditing',
        'DApp (Decentralized Application) Development',
        'Blockchain Consulting & Strategy',
        'Token Development & ICO Services',
        'NFT Marketplace Development',
        'DeFi (Decentralized Finance) Solutions',
        'Enterprise Blockchain Solutions',
        'Cross-chain Integration & Interoperability'
    ];

    const process = [
        'Requirement Analysis & Blockchain Selection',
        'Architecture Design & Smart Contract Development',
        'DApp Frontend & Backend Integration',
        'Testing, Security Audit & Deployment',
        'Maintenance & Upgrades'
    ];

    return (
        <div className="">
            <SerivesHeroSection
                title="Blockchain Development Company"
                description={<>
                    GenSols Technologies is a leading
                    <span className="text-darkpurple font-bold mr-1"> blockchain development firm </span>. We are at the forefront of Web3 innovation, transforming businesses with secured decentralized solutions. We specialize in building enterprise blockchain applications, smart contracts, and DApps that drive efficiency and transparency.
                </>}
                buttonText="Consult Our Experts"
                buttonLink="/contact"
                heroImage={ServiceHeroImage}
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
                                    src={blockchainService}
                                    alt="About Blockchain Development"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                    priority
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Expert Blockchain Services & Web3 Solutions
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                Our team of blockchain experts specializes in creating secure,
                                scalable, and innovative decentralized solutions that transform
                                business operations. We leverage cutting-edge blockchain technology
                                to build transparent and efficient systems that drive trust and growth.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                From DeFi platforms and NFT marketplaces to enterprise blockchain
                                solutions and smart contract development, we have the expertise
                                to bring your vision to the decentralized world.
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
                                Our Blockchain Services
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
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl bg-white">
                                <Image
                                    src={coreBlockchain}
                                    alt="Our Blockchain Services"
                                    width={1200}
                                    height={800}
                                    className="w-full h-auto object-contain rounded-2xl"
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
                            <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={blockchainProcess}
                                    alt="Our Blockchain Process"
                                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section3Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our Blockchain Development Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${section3Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section3Visible ? '0.2s' : '0s' }}>
                                From concept to deployment, we follow a comprehensive blockchain
                                development process to ensure your decentralized application is
                                secure, scalable, and aligned with your business objectives.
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
                        Secure & Scalable Blockchain Infrastructure
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Lets collaborate to create innovative blockchain solutions that bring transparency,
                        security, and efficiency to your business operations.
                    </p>
                    <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                        <Btn
                            label="Contact Our Blockchain Team"
                            link="/contact"
                            backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BlockchainClient;
