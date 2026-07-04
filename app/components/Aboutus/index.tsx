"use client";
import Image from "next/image";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { useCallback, useRef, useEffect, useState } from "react";

interface DataType {
  heading: string;
  imgSrc: string;
  paragraph: string;
  link: string;
  href: string;
}

const Aboutdata: DataType[] = [
  {
    heading: "About us",
    imgSrc: "/images/aboutus/imgOne.svg",
    paragraph:
      "GenSols Technologies LLC is a leading software development company specializing in innovative digital solutions. We transform ideas into powerful applications that drive business growth and enhance user experiences.",
    link: "Learn more",
    href: "/about",
  },
  {
    heading: "Services",
    imgSrc: "/images/aboutus/imgTwo.svg",
    paragraph:
      "From custom web applications to mobile solutions and AI integration, we deliver end-to-end software development services tailored to your business needs and industry requirements.",
    link: "Learn more",
    href: "/services",
  },
  {
    heading: "Our Works",
    imgSrc: "/images/aboutus/imgThree.svg",
    paragraph:
      "Explore our portfolio of successful projects across web development, mobile apps, and enterprise solutions. Each project showcases our commitment to quality, innovation, and client satisfaction.",
    link: "Learn more",
    href: "/portfolio",
  },
];

const Aboutus = () => {
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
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

  const handleClick = useCallback((href: string) => {
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }
    clickTimeoutRef.current = setTimeout(() => {
      window.location.href = href;
    }, 300);
  }, []);

  return (
    <div ref={sectionRef} id="aboutus-section">
      <div className="mx-auto max-w-7xl px-4 pb-24 mb-32 lg:px-10 rounded-3xl relative">
        <Image
          src="/images/aboutus/dots.svg"
          width={100}
          height={100}
          alt="dots-image"
          className="absolute bottom-1 -left-20"
        />

        <div className={`${animate ? "animate__animated animate__fadeInDown animate__slower" : ""}`}>
          <h3 className="text-center text-blue text-lg tracking-widest">
            ABOUT US
          </h3>
          <h4 className="text-center text-4xl lg:text-6xl font-bold">
            Know more about us
          </h4>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {Aboutdata.map((item, i) => (
            <div
              key={i}
              className={`w-[90%] sm:w-[320px] lg:w-[360px] bg-white rounded-3xl shadow-xl pt-10 pb-10 px-6 text-center hover:bg-navyblue group transition-all duration-300 hover:-translate-y-2 cursor-pointer ${animate ? "animate__animated animate__fadeInUp animate__slower" : ""
                }`}
              style={animate ? { animationDelay: `${i * 150}ms` } : {}}
              onClick={() => handleClick(item.href)}
            >
              <h4 className="text-3xl font-semibold text-black mb-5 group-hover:text-white">
                {item.heading}
              </h4>

              <div className="flex justify-center mb-5">
                <Image
                  src={item.imgSrc}
                  alt="About GenSols Technologies - Our Expertise"
                  width={100}
                  height={100}
                />
              </div>

              <p className="text-lg font-normal text-black group-hover:text-offwhite mb-5">
                {item.paragraph}
              </p>

              <div className="flex items-center justify-center gap-1 text-blue group-hover:text-white">
                <span className="text-lg font-semibold">{item.link}</span>
                <ChevronRightIcon width={20} height={20} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Aboutus;