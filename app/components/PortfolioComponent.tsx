"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PortfolioComponentProps, PortfolioItem } from "../types/Type";
import Image from "next/image";

export default function PortfolioComponent({
  items,
  showStats = true,
  showHeader = true,
  headerTitle = "Crafting Digital Excellence",
  headerDescription = "Our portfolio showcases transforming ideas into high-performance digital solutions including custom web applications, mobile app development, and enterprise software. Each project represents our commitment to quality, innovation, and client success.",
  portfolioSectionTitle = "Some of our Projects",
  statsData = [
    { number: "100+", label: "Total Projects" },
    { number: "100+", label: "Featured Projects" },
    { number: "98%", label: "Success Rate" },
    { number: "5★", label: "Average Rating" },
    { number: "24/7", label: "Support" },
    { number: "100%", label: "Satisfaction" },
  ],
  loading = false,
}: PortfolioComponentProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );
  const [showModal, setShowModal] = useState(false);
  const [animateHeader, setAnimateHeader] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";
    if (!document.head.querySelector('link[href*="animate.css"]')) {
      document.head.appendChild(link);
    }
    setAnimateHeader(true);

    return () => {
      const link = document.head.querySelector('link[href*="animate.css"]');
      if (link) {
        document.head.removeChild(link);
      }
    };
  }, []);

  useEffect(() => {
    if (!autoPlay || isHovered || showModal || items.length === 0) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [autoPlay, showModal, isHovered, items.length]);

  const nextSlide = () => {
    if (items.length === 0) return;
    setActiveSlide((prev) => (prev + 1) % items.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    if (items.length === 0) return;
    setActiveSlide(
      (prev) => (prev - 1 + items.length) % items.length
    );
    setAutoPlay(false);
  };

  const openProjectModal = (project: PortfolioItem) => {
    setSelectedProject(project);
    setShowModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
    document.body.style.overflow = "unset";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue to-purple flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple mx-auto"></div>
          <p className="text-purple mt-4">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue to-purple relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-10 right-10 w-32 h-32 sm:w-72 sm:h-72 bg-purple rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 sm:w-96 sm:h-96 bg-blue rounded-full blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-128 sm:h-128 bg-pink-300 rounded-full blur-3xl opacity-10 animate-pulse animation-delay-1000"></div>

        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple rounded-full opacity-60 animate-bounce"></div>
        <div className="absolute top-3/4 right-1/3 w-3 h-3 bg-blue rounded-full opacity-60 animate-bounce animation-delay-500"></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-pink-300 rounded-full opacity-60 animate-bounce animation-delay-1000"></div>
      </div>

      <div className="relative z-0 w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 pt-8 sm:pt-12 md:pt-20 pb-12">
          {showHeader && (
            <div
              id="portfolio-hero"
              className={`text-center mb-8 sm:mb-12 md:mb-16 scroll-mt-32 ${animateHeader ? "animate__animated animate__fadeInDown" : ""
                }`}
            >
              <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-lg border border-purple rounded-full px-3 sm:px-6 py-2 sm:py-3 mb-3 sm:mb-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="w-2 h-2 bg-purple rounded-full animate-pulse"></div>
                <span className="text-purple font-semibold text-xs sm:text-sm truncate">
                  FEATURED PROJECT PORTFOLIO
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black mb-3 sm:mb-6 leading-tight">
                Crafting Digital
                <span className="text-transparent bg-clip-text lg:mt-3 bg-gradient-to-r from-purple to-lightpurple block animate__animated animate__pulse animate__infinite animate__slower">
                  {" "}
                  Excellence
                </span>
              </h1>

              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-grey max-w-2xl mx-auto leading-relaxed animate__animated animate__fadeInUp">
                {headerDescription}
              </p>
            </div>
          )}

          {showStats && (
            <div id="portfolio-stats" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8 sm:mb-12 md:mb-16 scroll-mt-32">
              {statsData.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-white/80 backdrop-blur-lg border border-gray-200 rounded-lg sm:rounded-xl p-3 sm:p-4 text-center hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-purple-300 animate__animated animate__fadeInUp`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-purple mb-1 animate__animated animate__pulse animate__infinite animate__slower">
                    {stat.number}
                  </div>
                  <div className="text-grey text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          )}

          {items.length > 0 && (
            <div
              id="featured-showcase"
              className="bg-white/80 backdrop-blur-lg rounded-xl sm:rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden border border-grey mb-8 sm:mb-12 md:mb-16 transform hover:scale-[1.01] transition-all duration-500 scroll-mt-32"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 p-3 sm:p-6 md:p-8">
                <div className="flex flex-col justify-center order-2 lg:order-1 animate__animated animate__fadeInLeft">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-darkpurple text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold animate__animated animate__bounceIn">
                      {items[activeSlide].category}
                    </span>
                    <div className="flex items-center gap-1">
                      {[...Array(items[activeSlide].rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow animate__animated animate__heartBeat"
                          viewBox="0 0 20 20"
                          style={{ animationDelay: `${i * 200}ms` }}
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 mb-2 sm:mb-3 animate__animated animate__fadeInDown">
                    {items[activeSlide].name}
                  </h2>

                  <p className="text-grey text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4 leading-relaxed animate__animated animate__fadeInUp">
                    {items[activeSlide].description}
                  </p>

                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-6 animate__animated animate__fadeInUp">
                    {items[activeSlide].features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gradient-to-r from-purple to-darkpurple text-white px-2 sm:px-3 py-1 rounded-full text-xs hover:scale-105 transition-transform duration-300 animate__animated animate__zoomIn"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 animate__animated animate__fadeInUp">
                    <button
                      onClick={() => openProjectModal(items[activeSlide])}
                      className="bg-gradient-to-r from-purple to-darkpurple text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 text-xs sm:text-sm md:text-base flex-1 sm:flex-none animate__animated animate__pulse animate__infinite animate__slower"
                    >
                      View Details
                    </button>
                    <Link href="/contact">
                      <button className="border border-purple text-purple px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-105 text-xs sm:text-sm md:text-base flex-1 sm:flex-none">
                        Get in Touch
                      </button>
                    </Link>
                  </div>
                </div>

                <div className="order-1 lg:order-2 animate__animated animate__fadeInRight">
                  <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] rounded-lg sm:rounded-xl overflow-hidden group">
                    <div className="relative w-full h-full">
                      <Image
                        src={items[activeSlide].image}
                        alt={items[activeSlide].name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                        className="object-contain group-hover:scale-105 transition-transform duration-700 p-4"
                        priority={true}
                        quality={85}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div id="portfolio-gallery" className="mb-8 sm:mb-12 md:mb-16 animate__animated animate__fadeInUp scroll-mt-32">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple mb-4 sm:mb-6 flex text-center items-center gap-2">
              <span>{portfolioSectionTitle}</span>
            </h3>

            {items.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="bg-white/80 backdrop-blur-lg rounded-lg sm:rounded-xl shadow-lg border border-gray-200 overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-500 hover:scale-105 animate__animated animate__zoomIn"
                    style={{ animationDelay: `${index * 200}ms` }}
                    onClick={() => openProjectModal(item)}
                  >
                    <div className="relative bg-gray-100 aspect-video overflow-hidden">
                      <div className={`w-full h-full ${item.color} relative`}>
                        <div className="relative w-full h-full p-4">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            // sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="transition-transform duration-700"
                            priority={index < 3}
                            quality={80}
                          />
                          <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-transparent group-hover:from-black/20 transition-all duration-500"></div>
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center z-10 shadow-lg animate__animated animate__heartBeat animate__infinite animate__slower">
                            <span className="text-purple font-bold text-sm">+</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 sm:p-4 md:p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="bg-darkpurple text-white px-2 py-1 rounded text-xs font-semibold animate__animated animate__bounceIn truncate max-w-[70%]">
                          {item.category}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base md:text-lg font-bold text-purple mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors duration-300">
                        {item.name}
                      </h4>

                      <p className="text-grey text-xs sm:text-sm mb-3 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1 justify-center">
                        {item.tech.split(",").slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="bg-gradient-to-r from-purple/10 to-darkpurple/10 text-purple px-2 py-1 rounded-full text-xs border border-purple/20 hover:scale-105 transition-transform duration-300"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                        {item.tech.split(",").length > 3 && (
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs border border-gray-200">
                            +{item.tech.split(",").length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-grey text-lg">No featured projects found.</p>
                <Link href="/contact">
                  <button className="mt-4 bg-gradient-to-r from-purple to-darkpurple text-white px-6 py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
                    Be Our First Featured Project!
                  </button>
                </Link>
              </div>
            )}
          </div>
          <div id="start-project" className="bg-gradient-to-r from-purple to-lightpurple rounded-lg sm:rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 text-center text-white shadow-2xl transform hover:scale-[1.02] transition-all duration-500 animate__animated animate__fadeInUp scroll-mt-32">
            <div className="absolute inset-0 bg-black/10 rounded-lg sm:rounded-2xl md:rounded-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 sm:mb-4 animate__animated animate__pulse animate__infinite animate__slower">
                Ready to Start Your Project?
              </h2>
              <p className="text-xs sm:text-sm md:text-base mb-4 sm:mb-6 max-w-2xl mx-auto animate__animated animate__fadeInUp">
                Lets discuss your idea and create something amazing together.
                Your vision, our expertise - perfect combination!
              </p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center animate__animated animate__bounceInUp">
                <Link href="/contact">
                  <button className="bg-white text-purple px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-base hover:shadow-2xl transition-all duration-300 hover:scale-105 animate__animated animate__pulse animate__infinite">
                    Start Project
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showModal && selectedProject && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 z-50 top-0 pt-24 sm:pt-28 md:pt-24 pb-8 animate__animated animate__fadeIn">
          <div className="bg-white/95 backdrop-blur-lg rounded-lg sm:rounded-xl md:rounded-2xl w-full max-w-2xl lg:max-w-4xl max-h-[calc(100vh-120px)] sm:max-h-[calc(100vh-140px)] md:max-h-[calc(100vh-160px)] overflow-y-auto shadow-2xl transform animate__animated animate__zoomIn">
            <div className="sticky top-0 bg-white/95 backdrop-blur-lg border-b border-grey p-4 sm:p-6 flex items-center justify-between z-10">
              <span className="bg-darkpurple text-white px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-semibold animate__animated animate__bounceIn">
                {selectedProject.category}
              </span>
              <button
                onClick={closeModal}
                className="p-1 hover:bg-gray-100 rounded-full transition-all duration-300 text-lg sm:text-2xl text-gray-600 hover:text-purple-600 hover:scale-110 w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                <div className="animate__animated animate__fadeInLeft">
                  <div className="mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 animate__animated animate__fadeInDown">
                      {selectedProject.name}
                    </h2>
                    <p className="text-grey text-xs sm:text-sm md:text-base leading-relaxed animate__animated animate__fadeInUp">
                      {selectedProject.fullDescription}
                    </p>
                  </div>

                  <div className="animate__animated animate__fadeInUp mb-4 sm:mb-6">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                      Technology Stacks
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.features.map((feature, index) => (
                        <span
                          key={index}
                          className="bg-gradient-to-r from-purple to-darkpurple text-white px-2 sm:px-3 py-1 sm:py-2 rounded text-xs sm:text-sm hover:scale-105 transition-transform duration-300 animate__animated animate__zoomIn"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="animate__animated animate__fadeInUp">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-grey mb-2 sm:mb-3 flex items-center gap-2">
                      Deliverables
                    </h3>
                    <ul className="space-y-1 sm:space-y-2">
                      {selectedProject.deliverables.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-black text-xs sm:text-sm animate__animated animate__fadeInLeft"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <span className="w-2 h-2 bg-gradient-to-r from-purple to-lightpurple rounded-full mt-1.5 flex-shrink-0 animate-pulse"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-4 sm:space-y-6 animate__animated animate__fadeInRight">
                  <div className="relative bg-gray-100 rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                    <div className="relative aspect-video">
                      <Image
                        src={selectedProject.image}
                        alt={selectedProject.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-6"
                        quality={90}
                      />
                      <div className={`absolute inset-0 ${selectedProject.color} opacity-10`}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple to-lightpurple rounded-lg sm:rounded-xl p-4 sm:p-6 border border-purple-100 animate__animated animate__fadeInUp">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-black mb-2 sm:mb-3 flex items-center gap-2">
                      Project Summary
                    </h3>
                    <p className="text-purple-600 font-semibold text-xs sm:text-sm md:text-base bg-white/50 backdrop-blur-sm p-3 rounded-lg border border-purple-200">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center items-center animate__animated animate__bounceInUp">
                    <Link href="/contact">
                      <button className="bg-gradient-to-r from-purple to-lightpurple text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 text-xs sm:text-sm md:text-base flex items-center justify-center gap-2">
                        Get in Touch
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}