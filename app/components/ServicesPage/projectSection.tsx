'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import Image, { StaticImageData } from 'next/image';

// Import your project images
import maintanance from "@/assets/projects/maintanance traning.png"
import WXLLSPACE from "@/assets/projects/WXLLSPACE.png"
import Astral from "@/assets/projects/Astral.png"
import NUTRIUS from "@/assets/projects/NUTRIUS.png"

import 'swiper/css';
import 'swiper/css/effect-creative';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Project {
  id: number;
  title: string;
  image: StaticImageData | string;
  videoUrl: string;
  liveUrl: string;
  tags: string[];
  featured?: boolean;
}

export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set());
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const swiperRef = useRef<SwiperType | null>(null);

  // Fetch only featured projects from API
  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/projects');

        if (response.ok) {
          const data = await response.json();

          // Filter only featured projects
          const featuredProjects = data.filter((project: any) =>
            project.featured === true || project.featured === 'true'
          );

          console.log('📊 Total projects from API:', data.length);
          console.log('⭐ Featured projects found:', featuredProjects.length);

          // Map featured projects to our Project interface
          const mappedProjects: Project[] = featuredProjects.map((project: any, index: number) => {
            // Use default images in sequence if no image from API
            const defaultImages = [WXLLSPACE, maintanance, Astral, NUTRIUS];
            const defaultImage = defaultImages[index % defaultImages.length];

            return {
              id: project.id || index + 1,
              title: project.title || project.name || `Project ${index + 1}`,
              image: project.imageUrl ? project.imageUrl : defaultImage,
              videoUrl: project.videoUrl || "https://cdn.pixabay.com/video/2023/02/23/160456-807206943_tiny.mp4",
              liveUrl: project.liveUrl || project.url || "#",
              tags: project.tags || project.technologies || project.features || ["React", "Next.js", "TypeScript"],
              featured: true
            };
          });

          setProjects(mappedProjects);
        } else {
          // Fallback to default featured projects if API fails
          console.log('❌ API failed, using default featured projects');
          setProjects(getDefaultFeaturedProjects());
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback to default featured projects on error
        setProjects(getDefaultFeaturedProjects());
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  // Default featured projects in case API fails
  const getDefaultFeaturedProjects = (): Project[] => [
    {
      id: 1,
      title: "WXLLSPACE",
      image: WXLLSPACE,
      videoUrl: "https://cdn.pixabay.com/video/2023/02/23/160456-807206943_tiny.mp4",
      liveUrl: "https://wxllspace.com/",
      tags: ["C#", "ASP.NET", "PostgreSQL", "MongoDB", "Node.js", "React"],
      featured: true
    },
    {
      id: 2,
      title: "AI 3D Simulator for FEDEX",
      image: maintanance,
      videoUrl: "https://cdn.pixabay.com/video/2023/02/23/160456-807206943_tiny.mp4",
      liveUrl: "https://fedexpoc.situationexpert.com/",
      tags: ["PYTHON", "COMPUTER VISION", "AR FOUNDATION"],
      featured: true
    },
    {
      id: 3,
      title: "Astral Allies",
      image: Astral,
      videoUrl: "https://cdn.pixabay.com/video/2023/02/23/160456-807206943_tiny.mp4",
      liveUrl: "https://astralallies.com/",
      tags: ["Blockchain", "Smart Contract", "Frontend", "Marketplace"],
      featured: true
    },
    {
      id: 4,
      title: "NUTRIUS BODY",
      image: NUTRIUS,
      videoUrl: "https://cdn.pixabay.com/video/2023/02/23/160456-807206943_tiny.mp4",
      liveUrl: "https://nutriusbody.com",
      tags: ["Shopify", "E-commerce", "Product Development"],
      featured: true
    }
  ];

  const handleMouseEnter = useCallback((projectId: number) => {
    setHoveredProject(projectId);
    const video = videoRefs.current[projectId];
    if (video && loadedVideos.has(projectId)) {
      video.currentTime = 0;
      video.play().catch(() => { });
    }
  }, [loadedVideos]);

  const handleMouseLeave = useCallback((projectId: number) => {
    setHoveredProject(null);
    const video = videoRefs.current[projectId];
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }, []);

  const handleVideoLoaded = useCallback((projectId: number) => {
    setLoadedVideos(prev => new Set(prev).add(projectId));
  }, []);

  const setVideoRef = useCallback((projectId: number) => (el: HTMLVideoElement | null) => {
    videoRefs.current[projectId] = el;
    if (el) {
      el.addEventListener('loadeddata', () => handleVideoLoaded(projectId));
    }
  }, [handleVideoLoaded]);

  // Render image based on type (StaticImageData or string URL)
  const renderImage = (image: any, alt: string, className: string) => {
    if (typeof image === 'string') {
      return (
        <Image
          src={image}
          alt={alt}
          fill
          className={className}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      );
    } else {
      return (
        <Image
          src={image}
          alt={alt}
          fill
          className={className}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
          placeholder="blur"
        />
      );
    }
  };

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

  // If no featured projects found
  if (projects.length === 0) {
    return (
      <section className="bg-gradient-to-br from-pale-purple via-lightgrey to-white py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 md:mb-6">
            Featured <span className="text-purple">Projects</span>
          </h2>
          <p className="text-grey text-lg mb-8">No featured projects available at the moment.</p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
            <p className="text-yellow-800 text-sm">
              ⭐ No featured projects found. Please mark some projects as featured in your database.
            </p>
          </div>
        </div>
      </section>
    );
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
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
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
                    onMouseEnter={() => handleMouseEnter(project.id)}
                    onMouseLeave={() => handleMouseLeave(project.id)}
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
                    {hoveredProject === project.id && (
                      <div className="absolute inset-0 z-20">
                        <video
                          ref={setVideoRef(project.id)}
                          src={project.videoUrl}
                          muted
                          loop
                          playsInline
                          preload="none"
                          className="w-full h-full object-cover"
                          onLoadedData={() => handleVideoLoaded(project.id)}
                        />
                        <div className="absolute inset-0 bg-black/20" />
                      </div>
                    )}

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
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple hover:bg-darkpurple text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg shadow-md hover:scale-105 transform backdrop-blur-sm border border-purple/30 text-sm"
                        >
                          <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                          <span>View Live</span>
                        </a>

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