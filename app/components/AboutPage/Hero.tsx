"use client"
import "animate.css";

const TechArtwork = () => (
  <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
    {/* Floating backdrop glow orbs */}
    <div className="absolute top-10 left-10 w-64 h-64 bg-blue/10 rounded-full blur-[80px] opacity-75 animate-pulse"></div>
    <div className="absolute bottom-10 right-10 w-56 h-56 bg-purple/15 rounded-full blur-[80px] opacity-65"></div>

    {/* Animated Tech SVG */}
    <svg className="w-[85%] h-[85%] relative z-10 floating-icon" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="glow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
        <filter id="glow-filter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Hexagon and paths */}
      <polygon points="100,18 172,58 172,142 100,182 28,142 28,58" stroke="url(#glow-grad)" strokeWidth="2.5" strokeDasharray="6, 6" opacity="0.4" />
      <polygon points="100,28 162,63 162,137 100,172 38,137 38,63" stroke="url(#glow-grad)" strokeWidth="3" filter="url(#glow-filter)" opacity="0.8" />

      {/* Inner Circles */}
      <circle cx="100" cy="100" r="48" stroke="#3B82F6" strokeWidth="2" strokeDasharray="10, 5" className="spin-slow" />
      <circle cx="100" cy="100" r="32" stroke="#8B5CF6" strokeWidth="1.5" />

      {/* Code symbols */}
      <path d="M 88 90 L 78 100 L 88 110" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 112 90 L 122 100 L 112 110" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="105" y1="88" x2="95" y2="112" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" />

      {/* Tech Nodes */}
      <circle cx="100" cy="28" r="5" fill="#3B82F6" className="animate-pulse" />
      <circle cx="162" cy="63" r="5" fill="#8B5CF6" />
      <circle cx="38" cy="137" r="5" fill="#A855F7" />
    </svg>
  </div>
);

const AboutHero = () => {
  return (
    <section className="mx-auto max-w-7xl py-12 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="mb-6">
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight">
            Building Tomorrow&apos;s <br className="hidden sm:block" /> Solutions Today
          </h1>

          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Bytzon is a leading software engineering agency dedicated to delivering innovative technology solutions, custom enterprise software development, mobile app engineering, and digital transformation consulting that helps businesses scale and drive sustainable growth.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end mt-10 lg:mt-0">
          <TechArtwork />
        </div>
      </div>

      <style jsx global>{`
        .floating-icon {
          animation: floatAnimation 6s ease-in-out infinite;
        }
        
        .spin-slow {
          animation: spinSlow 12s linear infinite;
          transform-origin: center;
        }

        @keyframes floatAnimation {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(1deg);
          }
        }
        
        @keyframes spinSlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  );
};

export default AboutHero;