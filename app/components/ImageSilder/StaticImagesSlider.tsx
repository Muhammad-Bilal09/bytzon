import React from 'react';
import Image from 'next/image';

import clutch from '@/assets/award/clutch.webp';
import frim from '@/assets/award/good-firms.webp';
import topcompany from '@/assets/award/top-rated.webp';
import appfuture from '@/assets/award/app-futura.webp';
import upwork from '@/assets/award/upwork.webp';
import js from "@/assets/award/javascript.svg"
import python from "@/assets/award/python.svg"
import seo from "@/assets/award/seo.svg"
import ai from "@/assets/award/ai_training.svg"
import andriod from "@/assets/award/android_development.svg"
import english from "@/assets/award/us_english.svg"
import html from "@/assets/award/html.svg"
import php from "@/assets/award/php.svg"
import wordpress from "@/assets/award/wordpress.svg"

const StaticImagesSlider = () => {
  const staticImages = [
    clutch, frim, topcompany, appfuture, upwork,
    js, python, andriod, english, php, wordpress
  ];

  return (
    <div className="w-full py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="overflow-hidden">
        <div className="slider-container">
          <div className="slider-track">
            {[...Array(4)].map((_, setIndex) => (
              <div key={setIndex} className="slider-set">
                {staticImages.map((image, index) => (
                  <div
                    key={`${setIndex}-${index}`}
                    className="slider-item"
                  >
                    <Image
                      src={image}
                      alt={`Partner ${index + 1}`}
                      width={160}
                      height={160}
                      quality={100}
                      className="slider-image"
                      priority={setIndex === 0 && index < 5}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider-container {
          width: 100%;
          overflow: hidden;
        }

        .slider-track {
          display: flex;
          width: fit-content;
          animation: scroll 50s linear infinite;
        }

        .slider-set {
          display: flex;
          gap: 1.5rem;
          padding: 0 0.75rem;
        }

        .slider-item {
          flex-shrink: 0;
          width: 6rem;
          height: 6rem;
          display: flex;
          align-items: center;
          justify-content: center;
          // background-color: #f9fafb;
          border-radius: 0.5rem;
          padding: 0.75rem;
          transition: all 0.3s ease;
        }

        .slider-item:hover {
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transform: scale(1.05);
        }

        .slider-image {
          object-fit: contain;
          width: 100%;
          height: 100%;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }

        .slider-track:hover {
          animation-play-state: paused;
        }

        /* Responsive breakpoints */
        @media (min-width: 640px) {
          .slider-set {
            gap: 2rem;
            padding: 0 1rem;
          }
          .slider-item {
            width: 7rem;
            height: 7rem;
            padding: 1rem;
          }
        }

        @media (min-width: 768px) {
          .slider-set {
            gap: 2.5rem;
            padding: 0 1.25rem;
          }
          .slider-item {
            width: 8rem;
            height: 8rem;
          }
        }

        @media (min-width: 1024px) {
          .slider-set {
            gap: 3rem;
            padding: 0 1.5rem;
          }
          .slider-item {
            width: 9rem;
            height: 9rem;
          }
        }

        @media (min-width: 1280px) {
          .slider-set {
            gap: 4rem;
            padding: 0 2rem;
          }
          .slider-item {
            width: 10rem;
            height: 10rem;
          }
        }
      `}</style>
    </div>
  );
};

export default StaticImagesSlider;