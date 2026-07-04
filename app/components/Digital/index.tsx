"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const Digital = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";
    document.head.appendChild(link);
    setAnimate(true);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-b from-white to-lightblue/10 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue/5 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple/5 rounded-full blur-[90px] opacity-35"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">

          {/* Content Block */}
          <div className={`lg:col-span-7 text-center lg:text-left flex flex-col justify-center order-2 lg:order-1 ${animate ? "animate__animated animate__fadeInLeft animate__slower" : ""}`}>

            <h2 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold leading-tight mb-6 text-gray-900 tracking-tight">
              Software Development Partner For Startups
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              As a leading software engineering agency, **Bytzon** specializes in enterprise custom software development, hybrid and native mobile apps, full-stack web applications, and tailor-made AI & machine learning integrations. We help startups and scaling enterprises transform complex technical challenges into robust, intuitive digital solutions that accelerate growth and engage users worldwide.
            </p>

            <div className="flex justify-center lg:justify-start">
              <Link href="/contact">
                <button className="bg-gradient-to-r from-blue to-purple text-white px-8 py-3.5 rounded-xl font-bold hover:shadow-xl hover:shadow-purple/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-md text-sm lg:text-base">
                  Get Started
                </button>
              </Link>
            </div>
          </div>

          {/* Image Block */}
          <div className={`lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2 relative ${animate ? "animate__animated animate__fadeInRight animate__slower" : ""}`}>
            <div className="relative p-2.5 bg-white border border-gray-150 shadow-2xl rounded-3xl max-w-sm lg:max-w-full">
              <Image
                src="/images/digital/whoweare.png"
                alt="Bytzon - Leading Software Development Company"
                width={815}
                height={691}
                className="rounded-2xl w-full object-cover shadow-inner"
                priority
              />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-br from-blue to-purple rounded-2xl -z-10 hidden lg:block opacity-85"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Digital;