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
}

interface TestimonialsSectionProps {
  hometestimonials?: Testimonial[];
}

const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Atha K.',
    feedback: 'Bytzon is just the Best! I highly recommend working with this expert company! They fixed the colour design of my tumblr blog, making sure that the music player seamlessly aligns with the overall aesthetics. They tended to every detail and were extremely smooth in communication.'
  },
  {
    id: 2,
    name: 'Rhys C.',
    feedback: 'Thoroughly enjoy working with Bytzon, they are clearly capable and able to deliver the project as required. Will immediately hire them again to continue work for me. Would recommend.'
  },
  {
    id: 3,
    name: 'Halime B.',
    feedback: 'It was nice working with them. We got along well with their team. See you in the next projects. Thanks for your effort.'
  },
  {
    id: 4,
    name: 'Whitney B.',
    feedback: 'Bytzon team finished this project in record timing with no issues! I will definitely hire them for future projects!'
  },
  {
    id: 5,
    name: 'Nguyen T.',
    feedback: 'Bytzon has very good developers. They have got great skills and are very kind to clients. I am eager to work with them in the future.'
  },
  {
    id: 6,
    name: 'Shane B.',
    feedback: 'Great communication and reliability. They really knew what they were doing and did it in a timely manner!'
  },
  {
    id: 7,
    name: 'Yassir E.',
    feedback: 'Very great service, they are often available to communicate. I recommend them for any software development project.'
  },
  {
    id: 8,
    name: 'Didik I.',
    feedback: 'Fast delivery and perfect result. Excellent work on blockchain and smart contracts development.'
  }
];

const ClientSection: React.FC<TestimonialsSectionProps> = ({
  hometestimonials = defaultTestimonials,
}) => {
  const testimonials = hometestimonials || defaultTestimonials;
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

  const StarIcon = () => (
    <div className="flex gap-0.5 text-amber-400">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Main Testimonial Source (Visible on all, but structured better) */}
        <div className="space-y-6 hidden md:block">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`p-6 border border-gray-150 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 bg-white hover:border-purple/20 min-h-[140px] flex flex-col justify-between ${animate ? "animate__animated animate__fadeInLeft animate__slower" : ""}`}
              style={animate ? { animationDelay: `${index * 100}ms` } : {}}
            >
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                &quot;{testimonial.feedback}&quot;
              </p>
              <div className="flex items-center justify-between mt-auto">
                <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                <StarIcon />
              </div>
            </div>
          ))}
        </div>

        {/* Swiper Column */}
        <div className="w-full">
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
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                    <h4 className="font-bold text-sm text-white">{testimonial.name}</h4>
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
      </div>
    </section>
  );
};

export default ClientSection;