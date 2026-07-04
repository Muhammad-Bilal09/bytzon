'use client';

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import ITStaffingHero from '@/assets/services/It staffing.png';
import staffingAbout from '@/assets/services/it_staffing_about.png';
import staffingServices from '@/assets/services/staffing_services.png';
import staffingProcess from '@/assets/services/Staffing-Process.png';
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

const ITStaffingClient = () => {
    const { ref: section1Ref, isVisible: section1Visible } = useScrollAnimation();
    const { ref: section2Ref, isVisible: section2Visible } = useScrollAnimation();
    const { ref: section3Ref, isVisible: section3Visible } = useScrollAnimation();
    const { ref: section4Ref, isVisible: section4Visible } = useScrollAnimation();
    const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation();

    const services = [
        'Permanent IT Staffing',
        'Contract Staffing',
        'Contract-to-Hire',
        'Remote IT Staffing',
        'Project-Based Staffing',
        'IT Recruitment Process Outsourcing',
        'Team Augmentation',
        'Executive IT Search'
    ];

    const technologies = [
        'Web Development',
        'Mobile Development',
        'Cloud & DevOps',
        'Data Science & AI/ML',
        'Cybersecurity',
        'Blockchain',
        'ERP & CRM',
        'Digital Marketing'
    ];

    const roles = [
        'Software Developers & Engineers',
        'UI/UX Designers',
        'Project Managers',
        'Data Scientists & Analysts',
        'DevOps Engineers',
        'Cloud Architects',
        'Cybersecurity Experts',
        'IT Support Specialists'
    ];

    const benefits = [
        'Access to pre-vetted, qualified candidates',
        'Reduced time-to-hire and recruitment costs',
        'Flexible staffing models to match your needs',
        'Industry-specific expertise and knowledge',
        'Scalable solutions for growing businesses',
        'Comprehensive candidate screening process',
        'Ongoing support and performance monitoring',
        'Risk mitigation and quality assurance'
    ];

    const process = [
        'Requirement Analysis & Planning',
        'Candidate Sourcing & Screening',
        'Technical Assessment & Interviews',
        'Client Interviews & Selection',
        'Onboarding & Ongoing Support'
    ];

    return (
        <div className="">
            <SerivesHeroSection
                title="Expert IT Staffing Solutions & Recruitment"
                description={<>
                    GenSols Technologies is a premier
                    <span className="text-darkpurple font-bold mr-1"> IT staffing company </span>. we connect modern businesses with top-tier technology talent to drive innovation and growth. Our comprehensive IT recruitment solutions provide access to pre-vetted, elite professionals who can transform your software development initiatives and propel your business forward.
                </>}
                buttonText="Hire Top Talent"
                buttonLink="/contact"
                heroImage={ITStaffingHero}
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
                                    src={staffingAbout}
                                    alt="IT Staffing Expertise"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section1Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6 ${section1Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Specialized IT Recruitment & Staffing
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-4 leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.2s' : '0s' }}>
                                In today&apos;s competitive digital landscape, having the right IT talent can make
                                the difference between success and stagnation. Our IT staffing services are
                                designed to help businesses like yours find, hire, and retain top technology
                                professionals who can drive innovation and deliver results.
                            </p>
                            <p className={`text-base sm:text-lg text-black leading-relaxed ${section1Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section1Visible ? '0.4s' : '0s' }}>
                                With years of experience in technology recruitment and a deep understanding
                                of various IT domains, we provide staffing solutions that align with your
                                business objectives, culture, and technical requirements.
                            </p>
                            <div className={`mt-8 ${section1Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section1Visible ? '0.6s' : '0s' }}>
                                <Btn
                                    label="Explore Services"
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
                                Our Staffing Services
                            </h2>
                            <div className="space-y-4">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section2Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section2Visible ? `${index * 0.1}s` : '0s' }}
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
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={staffingServices}
                                    alt="Specialized Staffing Services"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Technology Expertise
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {technologies.map((tech, index) => (
                            <div
                                key={tech}
                                className={`flex items-center justify-center bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 group ${section3Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section3Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <span className="text-base font-medium text-gray-800 group-hover:text-darkpurple transition-colors duration-300 text-center">
                                    {tech}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section3Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        IT Roles We Fill
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {roles.map((role, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 group ${section3Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section3Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="flex-shrink-0 mt-1 p-1 bg-green-500 rounded-full group-hover:scale-110 transition-transform duration-300">
                                    <CheckIcon width={16} height={16} className="text-white" />
                                </div>
                                <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium">
                                    {role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-8 lg:mb-12 text-center ${section4Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                        Why Choose Our IT Staffing Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className={`flex items-start gap-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 group ${section4Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                style={{ animationDelay: section4Visible ? `${index * 0.1}s` : '0s' }}
                            >
                                <div className="flex-shrink-0 mt-1 p-2 bg-blue-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                                    <CheckIcon width={20} height={20} className="text-white" />
                                </div>
                                <p className="text-base sm:text-lg text-black group-hover:text-blue-600 transition-colors duration-300 font-medium">
                                    {benefit}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section
                ref={section4Ref}
                className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className={`order-2 lg:order-1 flex justify-center ${section4Visible ? 'animate__animated animate__fadeInLeft' : ''}`}>
                            <div className="relative w-full rounded-2xl overflow-hidden shadow-xl flex items-center justify-center h-auto">
                                <Image
                                    src={staffingProcess}
                                    alt="Recruitment Process and Workflow"
                                    width={1200}
                                    height={900}
                                    className="w-full h-auto object-contain rounded-2xl"
                                />
                            </div>
                        </div>
                        <div className={`order-1 lg:order-2 ${section4Visible ? 'animate__animated animate__fadeInRight' : ''}`}>
                            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8 ${section4Visible ? 'animate__animated animate__fadeInDown' : ''}`}>
                                Our Recruitment Process
                            </h2>
                            <p className={`text-base sm:text-lg text-black mb-6 leading-relaxed ${section4Visible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: section4Visible ? '0.2s' : '0s' }}>
                                Our proven recruitment process ensures we find the right talent that
                                matches your technical requirements, company culture, and business objectives.
                            </p>
                            <div className="space-y-4">
                                {process.map((step, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-4 group ${section4Visible ? 'animate__animated animate__fadeInUp' : ''}`}
                                        style={{ animationDelay: section4Visible ? `${index * 0.15 + 0.4}s` : '0s' }}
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
                            <div className={`mt-8 ${section4Visible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: section4Visible ? '0.8s' : '0s' }}>
                                <Btn
                                    label="Start Hiring"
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
                        Scale Your Dev Team with Elite IT Talent
                    </h2>
                    <p className={`text-base sm:text-lg text-black mb-8 leading-relaxed ${ctaVisible ? 'animate__animated animate__fadeIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.2s' : '0s' }}>
                        Let us help you build your dream team with top-tier IT professionals who can
                        drive innovation, enhance productivity, and contribute to your business success.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center ">
                        <div className={`${ctaVisible ? 'animate__animated animate__bounceIn' : ''}`} style={{ animationDelay: ctaVisible ? '0.4s' : '0s' }}>
                            <Btn
                                label="Hire IT Talent"
                                link="/contact?service=staffing"
                                backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ITStaffingClient;
