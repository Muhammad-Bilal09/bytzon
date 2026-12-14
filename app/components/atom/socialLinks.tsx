import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
type SocialLinkProps = {
  src: string;
  href: string;
  width: number;
  label: string;
};
export default function SocialLink({ src, href, width, label }: SocialLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center rounded-full border border-white/15 p-2 transition-colors hover:border-white/40 hover:bg-white/10"
    >
      <Image src={src} alt="" width={width} height={width} />
    </Link>
  );
}
