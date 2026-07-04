import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
type SocialLinkProps = {
  src: string;
  href: string;
  width: number;
};
export default function SocialLink({ src, href }: SocialLinkProps) {
  return (
    <Link
      href={href}
      target="blank"
      className=" border-2 border-grey rounded-[66%_28%_29%_71%_/36%_38%_60%_62%] hover:rounded-[49%_51%_61%_35%_/40%_64%_31%_60%] hover:bg-white transition-all duration-500 ease-in-out block"
    >
      <Image src={src} alt="link" className="rotate-3d-effect  p-2" />
    </Link>
  );
}
