"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

const HeroIllustration = () => (
  <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
    {/* Ambient Glows */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue/10 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple/15 rounded-full blur-[80px] pointer-events-none"></div>

    <svg className="w-[90%] h-[90%] relative z-10 floating-tech-icon" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gradient-primary" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="gradient-secondary" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#8B5CF6" floodOpacity="0.25" />
        </filter>
      </defs>
      
      {/* Central Tech Hub Ring */}
      <circle cx="100" cy="100" r="55" stroke="url(#gradient-primary)" strokeWidth="1.5" strokeDasharray="8, 4" className="spin-slow" />
      <circle cx="100" cy="100" r="42" stroke="white" strokeWidth="0.5" opacity="0.2" />

      {/* Connection paths */}
      <path d="M100,45 L100,25 M100,155 L100,175 M45,100 L25,100 M155,100 L175,100" stroke="white" strokeWidth="1" strokeDasharray="3, 3" opacity="0.3" />
      <path d="M60,60 L45,45 M140,60 L155,45 M60,140 L45,155 M140,140 L155,155" stroke="white" strokeWidth="1" strokeDasharray="3, 3" opacity="0.3" />

      {/* Main Central Screen */}
      <rect x="70" y="75" width="60" height="42" rx="6" fill="url(#gradient-secondary)" stroke="url(#gradient-primary)" strokeWidth="2" filter="url(#shadow)" />
      {/* Screen details */}
      <rect x="76" y="81" width="48" height="22" rx="3" fill="#020617" opacity="0.6" />
      <circle cx="81" cy="110" r="1.5" fill="#3B82F6" />
      <circle cx="86" cy="110" r="1.5" fill="#8B5CF6" />
      <rect x="94" y="109" width="30" height="2" rx="1" fill="white" opacity="0.3" />
      <path d="M96,117 L104,117 M100,117 L100,123" stroke="url(#gradient-primary)" strokeWidth="1.5" strokeLinecap="round" />

      {/* Floating Database Node */}
      <g>
        <rect x="145" y="40" width="30" height="26" rx="4" fill="url(#gradient-secondary)" stroke="#3B82F6" strokeWidth="1" />
        <circle cx="152" cy="47" r="1.5" fill="#10B981" />
        <line x1="158" y1="47" x2="168" y2="47" stroke="white" strokeWidth="0.5" opacity="0.6" />
        <circle cx="152" cy="53" r="1.5" fill="#3B82F6" />
        <line x1="158" y1="53" x2="168" y2="53" stroke="white" strokeWidth="0.5" opacity="0.6" />
        <circle cx="152" cy="59" r="1.5" fill="#8B5CF6" />
        <line x1="158" y1="59" x2="168" y2="59" stroke="white" strokeWidth="0.5" opacity="0.6" />
      </g>

      {/* Floating Mobile Node */}
      <g>
        <rect x="25" y="45" width="22" height="38" rx="4" fill="url(#gradient-secondary)" stroke="#8B5CF6" strokeWidth="1" />
        <rect x="29" y="49" width="14" height="28" rx="2" fill="#020617" opacity="0.6" />
        <circle cx="36" cy="80" r="1" fill="white" opacity="0.8" />
      </g>

      {/* Floating Code Node */}
      <g>
        <rect x="140" y="125" width="32" height="22" rx="4" fill="url(#gradient-secondary)" stroke="#EC4899" strokeWidth="1" />
        <path d="M148,133 L144,136 L148,139 M164,133 L168,136 L164,139 M158,132 L154,140" stroke="#EC4899" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Floating AI Node */}
      <g>
        <circle cx="45" cy="140" r="16" fill="url(#gradient-secondary)" stroke="#3B82F6" strokeWidth="1" />
        <path d="M40,135 L45,130 L50,135 M45,130 L45,142 M38,142 L42,146 M52,142 L48,146" stroke="#3B82F6" strokeWidth="1" strokeLinecap="round" />
        <circle cx="45" cy="140" r="4" stroke="#8B5CF6" strokeWidth="1" />
      </g>

      {/* Connecting nodes details */}
      <circle cx="100" cy="45" r="3.5" fill="#3B82F6" />
      <circle cx="100" cy="155" r="3.5" fill="#8B5CF6" />
      <circle cx="45" cy="100" r="3.5" fill="#EC4899" />
      <circle cx="155" cy="100" r="3.5" fill="#10B981" />
    </svg>
  </div>
);

const Banner = () => {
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
    <section ref={sectionRef} className="relative w-full overflow-hidden py-12 sm:py-20 lg:py-28 bg-gradient-to-b from-lightblue/30 via-white to-white">
      {/* Premium Tech Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-20 -right-20 w-[450px] h-[450px] bg-purple/8 rounded-full blur-[100px] opacity-70"></div>
        <div className="absolute top-1/3 -left-40 w-[350px] h-[350px] bg-blue/8 rounded-full blur-[90px] opacity-60"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          <div className={`lg:col-span-7 text-center lg:text-left ${animate ? "animate__animated animate__fadeInLeft animate__slower" : ""}`}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight text-gray-900">
              Custom Software <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue via-brightpurple to-purple">
                Development Agency
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Bytzon builds enterprise-grade custom software, high-performance web applications, and cutting-edge mobile apps for startups and scale-ups.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="/contact">
                <button className="w-full sm:w-auto text-base font-bold bg-gradient-to-r from-blue to-purple text-white py-4 px-10 rounded-xl hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
                  Get Started
                </button>
              </Link>
              <Link href="/about">
                <button className="w-full sm:w-auto text-base font-bold bg-white text-gray-700 border border-gray-200 py-4 px-10 rounded-xl hover:bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
          
          <div className={`lg:col-span-5 flex justify-center lg:justify-end ${animate ? "animate__animated animate__fadeInRight animate__slower" : ""} hidden lg:flex`}>
            <HeroIllustration />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .floating-tech-icon {
          animation: floatTech 5s ease-in-out infinite;
        }
        .spin-slow {
          animation: spinCircular 20s linear infinite;
          transform-origin: center;
        }
        @keyframes floatTech {
          0%, 100% {
            transform: translateY(0px) scale(1);
          }
          50% {
            transform: translateY(-8px) scale(1.02);
          }
        }
        @keyframes spinCircular {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
};

export default Banner;
