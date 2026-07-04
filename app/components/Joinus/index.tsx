"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const Join = () => {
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
        <div ref={sectionRef} className="my-20 sm:my-28 lg:my-32">
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className={`relative overflow-hidden bg-gradient-to-r from-blue via-brightpurple to-purple rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-xl shadow-purple/10 transition-all duration-500 hover:scale-[1.01] ${animate ? "animate__animated animate__fadeInUp" : ""}`}>
                    {/* Visual pattern background overlay */}
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.15),transparent)] pointer-events-none"></div>

                    <div className="relative z-10 max-w-3xl mx-auto space-y-6">

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                            Ready to Start Your Project?
                        </h2>

                        <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-xl mx-auto leading-relaxed">
                            Let&apos;s discuss your idea and build something exceptional together. Your vision combined with Bytzon&apos;s engineering expertise is the recipe for success.
                        </p>

                        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/contact">
                                <button className="w-full sm:w-auto bg-white text-purple px-10 py-4 rounded-xl font-bold text-base hover:bg-purple-50 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                                    Get a Free Quote
                                </button>
                            </Link>
                            <Link href="/career">
                                <button className="w-full sm:w-auto bg-white/10 text-white border border-white/20 px-10 py-4 rounded-xl font-bold text-base hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                                    Join Our Team
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Join;
