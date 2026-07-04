import React from 'react';
import Image from 'next/image';
import Btn from '@/app/components/atom/button';
import { StaticImageData } from 'next/image';

interface SerivesHeroSectionProps {
  title: React.ReactNode;
  description: React.ReactNode;
  buttonText: string;
  buttonLink: string;
  heroImage: string | StaticImageData;
  staticImages: (string | StaticImageData)[];
}

const SerivesHeroSection: React.FC<SerivesHeroSectionProps> = ({
  title,
  description,
  buttonText,
  buttonLink,
  heroImage,
  staticImages,
}) => {
  return (
    <section className="">
      <div className="container mx-auto flex flex-col lg:flex-row items-center py-16 px-4 lg:px-20">
        <div className="lg:w-1/2 mb-8 lg:mb-0">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
          <p className="text-gray-600 text-lg mb-10">{description}</p>

          {/* <Btn label={buttonText} link={buttonLink} /> */}
             <Btn label={buttonText} link={buttonLink} backgroundClass="bg-darkpurple text-white border-2 border-darkpurple hover:bg-white hover:text-darkpurple" /> 
        </div>
        <div className="lg:w-1/2 flex justify-center">
          <Image src={heroImage} alt="image" className="max-w-full h-auto" />
        </div>
      </div>
      <div className="container flex flex-wrap justify-between gap-8 py-4 px-4 lg:px-20">
        {staticImages.map((image, index) => (
          <div key={index} className="w-32 h-32">
            <Image
              src={image}
              alt={`Static Image ${index + 1}`}
              className="w-full h-full object-cover"
              width={400}
              height={400}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SerivesHeroSection;
