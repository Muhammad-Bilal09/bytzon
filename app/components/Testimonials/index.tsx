"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';
import { useEffect, useState, useRef } from 'react';

interface Testimonial {
  id: number;
  name: string;
  feedback: string;
  company: string;
  role: string;
  projectType: string;
}

interface TestimonialsSectionProps {
  hometestimonials?: Testimonial[];
}

const ClientSection: React.FC<TestimonialsSectionProps> = ({
  hometestimonials = [],
}) => {
  const testimonials = hometestimonials;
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

  const bgColors = [
    'bg-gradient-to-r from-blue to-darkblue text-white shadow-lg shadow-blue/10',
    'bg-gradient-to-r from-purple to-darkpurple text-white shadow-lg shadow-purple/10',
    'bg-gradient-to-r from-blue via-brightpurple to-purple text-white shadow-lg shadow-purple/10',
    'bg-gradient-to-r from-darkpurple to-purple text-white shadow-lg shadow-purple/10',
    'bg-gradient-to-r from-blue to-purple text-white shadow-lg shadow-purple/10',
    'bg-gradient-to-r from-purple to-brightpurple text-white shadow-lg shadow-purple/10',
  ];

  if (testimonials.length === 0) return null;

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8 relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Testimonials Review Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Bytzon",
            "url": "https://www.bytzon.com",
            "review": testimonials.map(testimonial => ({
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": testimonial.name
              },
              "reviewBody": testimonial.feedback,
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5"
              }
            })),
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5.0",
              "reviewCount": testimonials.length,
              "bestRating": "5"
            }
          })
        }}
      />

      <div className={`text-center mb-16 ${animate ? "animate__animated animate__fadeInDown animate__slower" : ""}`}>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
          What Our Clients Say
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Hear from our satisfied customers. We strive to provide the best service and ensure client satisfaction at all times.
        </p>
      </div>

      <div className="mx-auto w-full max-w-3xl">
          <Swiper
            direction="vertical"
            slidesPerView={3}
            spaceBetween={30}
            autoplay={{
              delay: 1800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={true}
            modules={[Autoplay]}
            className="mySwiper"
            style={{ height: '480px' }}
            speed={800}
            breakpoints={{
              0: { slidesPerView: 1.2, direction: 'horizontal', spaceBetween: 16 },
              768: { slidesPerView: 3, direction: 'vertical', spaceBetween: 24 }
            }}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={testimonial.id} className="h-full">
                <div
                  className={`p-6 rounded-2xl transition-all duration-300 h-full flex flex-col justify-between ${bgColors[index % bgColors.length]}`}
                >
                  <p className="text-sm leading-relaxed mb-4 flex-grow opacity-95">
                    &quot;{testimonial.feedback}&quot;
                  </p>
                  <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4 mt-auto">
                    <div>
                      <h4 className="font-bold text-sm text-white">{testimonial.name}</h4>
                      <p className="mt-1 text-xs text-white/80">
                        {testimonial.role}, {testimonial.company}
                      </p>
                      <p className="mt-1 text-xs text-white/70">{testimonial.projectType}</p>
                    </div>
                    <div className="flex gap-0.5 text-white/90">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
    </section>
  );
};

export default ClientSection;