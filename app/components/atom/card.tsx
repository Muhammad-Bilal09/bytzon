import Image from 'next/image';
import React from 'react';
import { StaticImageData } from 'next/image';
import Link from 'next/link';

interface CardProps {
  title: string;
  description: string;
  imageSrc?: string | StaticImageData;
  backgroundClass?: string;
  href: string;
}


const Card: React.FC<CardProps> = ({
  title,
  description,
  imageSrc,
  backgroundClass,
  href,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-150 shadow-md p-6 text-center transition-all duration-300 hover:shadow-xl hover:shadow-purple/5 hover:-translate-y-1">
      <Link href={href} className="block h-full">
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={title}
            width={128}
            height={128}
            className={`w-28 h-28 mx-auto rounded-full mb-6 object-cover ${backgroundClass}`}
          />
        )}
        <h3 className="text-xl text-gray-900 font-bold mb-2 group-hover:text-purple transition-colors">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </Link>
    </div>
  );
};

export default Card;

