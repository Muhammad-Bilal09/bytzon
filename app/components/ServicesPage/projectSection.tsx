'use client';
import { useState, useEffect } from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative, Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';

import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Project {
  id: string;
  title: string;
  image: string;
  liveUrl: string | null;
  tags: string[];
}

export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch only featured projects from API
  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/projects');

        if (response.ok) {
          const data = (await response.json()) as Array<{
            id: string;
            title: string;
            imageUrl: string;
            liveUrl: string | null;
            tags: string[];
            featured: boolean;
          }>;
          setProjects(
            data
              .filter((project) => project.featured && project.imageUrl)
              .map(({ id, title, imageUrl, liveUrl, tags }) => ({
                id,
                title,
                image: imageUrl,
                liveUrl,
                tags,
              })),
          );
        } else {
          setProjects([]);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        setProjects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  const renderImage = (image: string, alt: string, className: string) => (
    <Image
      src={image}
      alt={alt}
      fill
      className={className}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    />
  );

  if (loading) {
    return (
      <section className="bg-gradient-to-br from-pale-purple via-lightgrey to-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple mx-auto"></div>
          <p className="text-purple mt-4">Loading featured projects...</p>
        </div>
      </section>
    );
  }

  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="bg-gradient-to-br from-pale-purple via-lightgrey to-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 md:mb-6 relative z-10">
              Featured <span className="text-purple relative">
                Projects
                <div className="absolute bottom-2 left-0 w-full h-3 bg-purple/20 -z-10 transform -rotate-1 scale-110"></div>
              </span>
            </h2>
          </div>
          <p className="text-grey text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2">
            {`Showing ${projects.length} featured project${projects.length > 1 ? 's' : ''} from our portfolio`}
          </p>

          {/* Featured projects counter */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-purple/10 text-purple text-xs font-semibold rounded-full border border-purple/20">
            <span className="w-2 h-2 bg-purple rounded-full"></span>
            {projects.length} Featured Project{projects.length > 1 ? 's' : ''}
          </div>
        </div>

        <div className="relative px-2 sm:px-4">
          <Swiper
            modules={[Autoplay, EffectCreative, Navigation, Pagination]}
            effect="creative"
            creativeEffect={{
              prev: {
                shadow: true,
                translate: ["-100%", 0, -400],
              },
              next: {
                shadow: true,
                translate: ["100%", 0, -400],
              },
            }}
            autoplay={{
              delay: 2500, // Very fast auto-switch (2.5 seconds)
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
              waitForTransition: false,
            }}
            speed={400} // Very fast transition
            loop={projects.length > 1}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1.2}
            spaceBetween={20}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              640: {
                slidesPerView: 1.1,
                spaceBetween: 18,
              },
              768: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 1.4,
                spaceBetween: 25,
              },
              1280: {
                slidesPerView: 1.6,
                spaceBetween: 30,
              },
            }}
            pagination={{
              clickable: true,
              type: 'bullets',
              dynamicBullets: true,
              dynamicMainBullets: 3,
            }}
            navigation={false}
            className="projects-swiper"
            watchSlidesProgress={true}
            resistance={false}
            threshold={5}
            shortSwipes={true}
          >
            {projects.map((project, index) => (
              <SwiperSlide key={project.id}>
                {({ isActive }) => (
                  <div
                    className={`relative h-72 sm:h-80 md:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden transition-all duration-300 transform ${isActive
                        ? 'scale-100 z-10 shadow-xl'
                        : 'scale-85 opacity-60 z-0 shadow-md'
                      }`}
                  >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                      {renderImage(
                        project.image,
                        project.title,
                        "object-cover w-full h-full"
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    </div>

                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4 z-40">
                      <span className="px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full border border-yellow-500 shadow-lg">
                        ⭐ FEATURED
                      </span>
                    </div>

                    {/* Video Overlay */}
                    {/* Content Overlay */}
                    <div className="absolute inset-0 z-30 flex flex-col justify-end p-4 sm:p-6 md:p-8">
                      <div className="mb-3">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                          {project.title}
                        </h3>
                        <div className="w-12 h-1 bg-purple rounded-full"></div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4 sm:mb-6 max-h-12 overflow-hidden">
                        {project.tags.slice(0, 3).map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-purple/20 text-purple text-xs font-semibold rounded-full border border-purple/30 backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple hover:bg-darkpurple text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg shadow-md hover:scale-105 transform backdrop-blur-sm border border-purple/30 text-sm"
                          >
                            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                            <span>View Live</span>
                          </a>
                        )}

                        <div className="text-white/80 text-xs font-medium backdrop-blur-sm bg-black/30 px-2 py-1 rounded-md">
                          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .projects-swiper {
          padding: 15px 0;
        }
        
        .swiper-pagination-bullet {
          width: 6px;
          height: 6px;
          background: rgba(185, 85, 154, 0.4);
          opacity: 0.6;
          transition: all 0.2s ease;
        }
        
        .swiper-pagination-bullet-active {
          background: rgba(185, 85, 154, 1);
          opacity: 1;
          transform: scale(1.2);
        }
        
        .swiper-pagination {
          position: relative;
          margin-top: 25px;
        }

        .swiper-button-next,
        .swiper-button-prev {
          background: rgba(255, 255, 255, 0.95);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          color: rgba(185, 85, 154, 1);
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          border: 1px solid rgba(185, 85, 154, 0.2);
        }

        .swiper-button-next:hover,
        .swiper-button-prev:hover {
          background: white;
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(185, 85, 154, 0.25);
        }

        .swiper-button-next::after,
        .swiper-button-prev::after {
          font-size: 16px;
          font-weight: bold;
        }

        /* Performance optimizations */
        .swiper-slide {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          transform: translateZ(0);
          will-change: transform;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}