'use client';

import Link from 'next/link';
import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';

const ScrollVideoSection = () => {
  const [videoHeight, setVideoHeight] = useState(100); // For mobile
  const [videoWidth, setVideoWidth] = useState(100); // For desktop
  const [showContent, setShowContent] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Video loading timeout - show image if video doesn't load within 5 seconds
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!videoLoaded && !videoError) {
        console.log('Video loading timeout - showing fallback image');
        setVideoError(true);
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [videoLoaded, videoError]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      // Check if section is in viewport
      if (sectionTop <= 0 && sectionTop > -sectionHeight + window.innerHeight) {
        // Calculate scroll progress within the section
        const scrolled = Math.abs(sectionTop);
        const scrollProgress = scrolled / (window.innerHeight * 1.5);
        
        if (isMobile) {
          // MOBILE: Video shrinks vertically
          if (scrollProgress < 0.33) {
            setVideoHeight(100);
            setShowContent(false);
          } else if (scrollProgress < 0.66) {
            setVideoHeight(70);
            setShowContent(false);
          } else {
            setVideoHeight(40);
            setShowContent(true);
          }
        } else {
          // DESKTOP: Video shrinks horizontally
          if (scrollProgress < 0.33) {
            setVideoWidth(100);
            setShowContent(false);
          } else if (scrollProgress < 0.66) {
            setVideoWidth(75);
            setShowContent(false);
          } else {
            setVideoWidth(50);
            setShowContent(true);
          }
        }
      } else if (sectionTop > 0) {
        // Above the section - reset to initial state
        setVideoHeight(100);
        setVideoWidth(100);
        setShowContent(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  const handleVideoError = () => {
    console.error('Video failed to load');
    setVideoError(true);
  };

  const handleVideoLoad = () => {
    console.log('Video loaded successfully');
    setVideoLoaded(true);
  };

  return (
    <div ref={sectionRef} className="relative min-h-[250vh] bg-white mb-8">
      {/* Main container - sticky positioning */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* MOBILE LAYOUT - Vertical stacking */}
        <div className="md:hidden relative w-full h-full flex flex-col">
          {/* Video section - shrinks vertically on mobile */}
          <div
            className="relative w-full transition-all duration-500 ease-out"
            style={{
              height: `${videoHeight}vh`,
            }}
          >
            {/* Fallback image - shows if video fails or doesn't load */}
            {(videoError || !videoLoaded) && (
              <Image
                src="/assets/meetingerrorimage.webp"
                alt="Meeting"
                fill
                className="object-cover"
              />
            )}
            
            {/* Video */}
            <video
              ref={videoRef}
              className={`w-full h-full object-cover ${videoError ? 'hidden' : 'block'}`}
              autoPlay
              loop
              muted
              playsInline
              onError={handleVideoError}
              onLoadedData={handleVideoLoad}
              onCanPlay={handleVideoLoad}
            >
              <source src="/assets/meetingvideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Video overlay */}
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          {/* Content section - appears below video on mobile */}
          <div
            className={`flex-1 flex items-center justify-center px-6 py-8 transition-all duration-500 ${
              showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{
              pointerEvents: showContent ? 'auto' : 'none',
            }}
          >
            <div className="max-w-lg text-center">
              <p className="text-purple text-xs font-semibold tracking-wider mb-3">
                CAREERS
              </p>
              <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                Human-first is our foundation.
              </h1>
              <p className="text-base text-gray-700 mb-6">
                Join a culture that celebrates excellence and diversity, Globally!
              </p>
              <Link href={'/jobs'}>
                <button className="bg-purple hover:bg-cyan-500 text-white font-semibold px-8 py-3 rounded-full text-base transition-colors shadow-lg hover:shadow-xl">
                  Join Us
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* DESKTOP LAYOUT - Horizontal side by side */}
        <div className="hidden md:flex relative w-full h-full items-center">
          {/* Video section - shrinks horizontally on desktop */}
          <div
            className="relative transition-all duration-500 ease-out"
            style={{
              width: `${videoWidth}%`,
              height: '100vh',
            }}
          >
            {/* Fallback image - shows if video fails or doesn't load */}
            {(videoError || !videoLoaded) && (
              <Image
                src="/assets/meetingerrorimage.webp"
                alt="Meeting"
                fill
                className="object-cover"
              />
            )}
            
            {/* Video */}
            <video
              ref={videoRef}
              className={`w-full h-full object-cover ${videoError ? 'hidden' : 'block'}`}
              autoPlay
              loop
              muted
              playsInline
              onError={handleVideoError}
              onLoadedData={handleVideoLoad}
              onCanPlay={handleVideoLoad}
            >
              <source src="/assets/meetingvideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Video overlay */}
            <div className="absolute inset-0 bg-black/30"></div>
          </div>

          {/* Content section - appears on right side on desktop */}
          <div
            className={`absolute right-0 h-full flex items-center justify-center px-8 lg:px-16 transition-all duration-500 ${
              showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
            style={{
              width: videoWidth === 50 ? '50%' : '0%',
              pointerEvents: showContent ? 'auto' : 'none',
            }}
          >
            <div className="max-w-xl">
              <p className="text-purple text-sm md:text-base font-semibold tracking-wider mb-4">
                CAREERS
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Human-first is our foundation.
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                Join a culture that celebrates excellence and diversity, Globally!
              </p>
              <Link href={'/jobs'}>
                <button className="bg-purple hover:bg-cyan-500 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors shadow-lg hover:shadow-xl">
                  Join Us
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollVideoSection;