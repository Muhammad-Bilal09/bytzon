"use client";
import Image from "next/image";
import Link from "next/link";
import ceoImage from "@/assets/ceo.png";
import { useEffect, useState, useRef } from "react";

const Dedicated = () => {
    const [animate, setAnimate] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
            "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";
        document.head.appendChild(link);

        const element = sectionRef.current;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAnimate(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.2 }
        );

        if (element) {
            observer.observe(element);
        }

        return () => {
            document.head.removeChild(link);
            if (element) observer.unobserve(element);
        };
    }, []);

    return (
        <div ref={sectionRef} className="relative py-20 lg:py-32 overflow-hidden flex items-center bg-gradient-to-b from-white via-pale-purple/20 to-white">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-purple/5 rounded-full blur-[100px] opacity-40"></div>
                <div className="absolute bottom-1/4 left-0 w-[450px] h-[450px] bg-blue/5 rounded-full blur-[110px] opacity-35"></div>
            </div>

            {/* Decorative Spiral */}
            <Image
                src="/images/dedicated/spiral.svg"
                height={272}
                width={686}
                alt="spiral-design"
                className="absolute left-0 hidden lg:block -z-10 opacity-40"
            />

            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center'>

                    {/* CEO Image Container */}
                    <div className={`lg:col-span-5 relative flex justify-center lg:justify-start ${animate ? "animate__animated animate__fadeInLeft animate__slower" : ""}`}>
                        <div className="relative p-2.5 bg-white border border-gray-150 shadow-2xl rounded-3xl max-w-sm lg:max-w-full">
                            <Image
                                src={ceoImage}
                                alt="Abdullah Saighal - CEO Bytzon"
                                width={380}
                                className="rounded-2xl w-full object-cover shadow-inner"
                                priority
                            />
                            {/* Decorative frame elements */}
                            <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-br from-blue to-purple rounded-2xl -z-10 hidden lg:block opacity-85"></div>
                        </div>
                    </div>

                    {/* CEO Content Section */}
                    <div className={`lg:col-span-7 relative text-center lg:text-left ${animate ? "animate__animated animate__fadeInRight animate__slower" : ""}`}>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-softpurple/40 border border-purple/15 text-purple font-semibold text-xs tracking-wider uppercase mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple"></span>
                            Leadership Statement
                        </span>
                        
                        <h2 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold leading-tight mb-6">
                            <span className="text-gray-900">Driving Innovation &</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue to-purple mt-2">
                                Transforming Visions into Reality
                            </span>
                        </h2>

                        <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
                            I have always believed that the strongest solutions come from the strongest teams. Proud of every mind at Bytzon who turns coffee into brilliant code and ideas into reality. As CEO, my job is to provide the canvas, but our developers and engineers paint the masterpiece. We empower talent to be pioneers.
                        </p>

                        {/* Enhanced Stats Section */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 max-w-xl mx-auto lg:mx-0">
                            <div className="text-center bg-white border border-gray-150 p-4 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                                <div className="text-2xl lg:text-3xl font-extrabold text-blue mb-1">100+</div>
                                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Projects</div>
                            </div>
                            <div className="text-center bg-white border border-gray-150 p-4 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                                <div className="text-2xl lg:text-3xl font-extrabold text-purple mb-1">45+</div>
                                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Clients</div>
                            </div>
                            <div className="text-center bg-white border border-gray-150 p-4 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                                <div className="text-2xl lg:text-3xl font-extrabold text-blue mb-1">98%</div>
                                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Success</div>
                            </div>
                            <div className="text-center bg-white border border-gray-150 p-4 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                                <div className="text-2xl lg:text-3xl font-extrabold text-purple mb-1">4.7★</div>
                                <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Rating</div>
                            </div>
                        </div>

                        {/* CEO Signature */}
                        <div className="border-t border-gray-100 pt-6 mt-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-center lg:text-left">
                                <p className="text-xl font-bold text-gray-900">
                                    Abdullah Saighal
                                </p>
                                <p className="text-sm text-purple font-medium mt-1">
                                    CEO & Founder, Bytzon
                                </p>
                            </div>
                            
                            {/* CTA Action Buttons */}
                            <div className="flex gap-3">
                                <Link href="/contact">
                                    <button className="bg-gradient-to-r from-blue to-purple text-white px-6 py-3 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-purple/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                                        Hire Us
                                    </button>
                                </Link>
                                <Link href="/portfolio">
                                    <button className="border border-purple/35 text-purple px-6 py-3 rounded-xl font-bold text-sm hover:bg-purple hover:text-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                                        View Our Work
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dedicated;