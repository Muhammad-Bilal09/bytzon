'use client'

import SerivesHeroSection from '@/app/components/molecules/servicesHeroSection';
import React from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { CheckIcon } from '@heroicons/react/20/solid';
import serviceHeroImage from '@/assets/services/webservice.webp';
import webServiceone from '@/assets/services/webservicone.png';
import webServicetwo from '@/assets/services/webservicestwo.png';
import webServicethree from '@/assets/services/webservicthree.png';
import StaticImagesSlider from '@/app/components/ImageSilder/StaticImagesSlider';
import ProjectsSection from '@/app/components/ServicesPage/projectSection';

const WebAppDevelopmentClient = () => {

    const services = [
        'Custom web application development',
        'Responsive design and front-end development',
        'Backend development and database integration',
        'E-commerce solutions and CMS development',
    ];

    const process = [
        'Requirement Gathering and Analysis',
        'UI/UX Design and Prototyping',
        'Front-end and Back-end Development',
        'Testing, Deployment, and Maintenance',
    ];

    return (
        <div className="">
            {/* Service Schema for SEO */}


            <SerivesHeroSection
                title="Custom Web Application Development Services"
                description="GenSols Technologies is a premier custom web development company. We engineer scalable, high-performance web applications that transform your business identity and deliver exceptional user experiences through cutting-edge full-stack development."
                buttonText="Start Your Project"
                buttonLink="/contact" heroImage={serviceHeroImage} staticImages={[]}
            />
            <StaticImagesSlider />

            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className="order-2 lg:order-1 flex justify-center">
                            <div className="relative">
                                <Image
                                    src={webServiceone}
                                    alt="Professional Web Application Development"
                                    className="object-contain rounded-2xl shadow-sm"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-4 lg:mb-6">
                                About Our Web Development Services
                            </h2>
                            <p className="text-base sm:text-lg text-black mb-4 leading-relaxed">
                                Our team of expert web developers specializes in creating scalable
                                and high-performance web applications. We focus on building custom
                                websites that are secure, responsive, and tailored to your
                                business needs. With the latest technologies and frameworks, we
                                ensure seamless user experiences across all devices and platforms.
                            </p>
                            <p className="text-base sm:text-lg text-black leading-relaxed">
                                From e-commerce websites to custom enterprise applications, we
                                have the expertise to bring your ideas to life with cutting-edge
                                web development practices.
                            </p>
                            <div className="mt-8">
                                <Btn label="Explore More" link="/services" backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <ProjectsSection />
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8">
                                Our Core Web Development Services
                            </h2>
                            <div className="space-y-4">
                                {services.map((service, index) => (
                                    <div key={index} className="flex items-start gap-4 group">
                                        <div className="flex-shrink-0 mt-1 p-2 bg-darkpurple rounded-lg group-hover:bg-black transition-colors duration-300">
                                            <CheckIcon width={20} height={20} className="text-white" />
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium">
                                            {service}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8">
                                <Btn label="Get Started" link="/contact" backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple" />
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <div className="relative w-full h-64 sm:h-80 lg:h-96 p-6">
                                <Image
                                    src={webServicetwo}
                                    alt="Custom Web Solutions and Enterprise Apps"
                                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        <div className="order-2 lg:order-1 flex justify-center">
                            <div className="relative w-full h-64 sm:h-80 lg:h-96">
                                <Image
                                    src={webServicethree}
                                    alt="Full-Cycle Web Development Process"
                                    className="w-full h-full object-cover rounded-2xl shadow-xl"
                                />
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-darkpurple mb-6 lg:mb-8">
                                Our Web Development Process
                            </h2>
                            <p className="text-base sm:text-lg text-black mb-6 leading-relaxed">
                                From conceptualization to deployment, we follow a structured
                                approach to ensure your web application is developed efficiently,
                                meeting your specific business goals and requirements.
                            </p>
                            <div className="space-y-4">
                                {process.map((step, index) => (
                                    <div key={index} className="flex items-start gap-4 group">
                                        <div className="flex-shrink-0 mt-1 min-w-fit px-3 py-2 bg-darkpurple text-white rounded-lg font-bold text-sm group-hover:bg-black transition-colors duration-300">
                                            {index + 1}
                                        </div>
                                        <p className="text-base sm:text-lg text-black group-hover:text-darkpurple transition-colors duration-300 font-medium pt-1">
                                            {step}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-8">
                                <Btn label="Start Your Project" link="/contact" backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 lg:mb-6">
                        Ready to Transform Your Web Presence?
                    </h2>
                    <p className="text-base sm:text-lg text-black mb-8 leading-relaxed">
                        Lets collaborate to build an exceptional web application that drives your business growth and exceeds your expectations.
                    </p>
                    <Btn
                        label="Contact Our Team"
                        link="/contact"
                        backgroundClass="bg-darkpurple text-white border-2 border-white hover:bg-white hover:text-darkpurple hover:border-darkpurple hover:scale-105 transition-all"
                    />        </div>
            </section>
        </div>
    );
};

export default WebAppDevelopmentClient;
