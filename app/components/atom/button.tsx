import Link from 'next/link';
import React, { ReactNode } from 'react';

type BtnType = {
  link: string;
  label: string;
  children?: ReactNode;
  backgroundClass?: string;
};

export default function Btn({
  link,
  label,
  children,
  backgroundClass = "bg-gradient-to-r from-blue to-purple text-white border-transparent hover:shadow-lg hover:shadow-purple/20",
}: BtnType) {
  return (
    <Link
      href={link}
      className={`inline-flex items-center justify-center text-base font-bold px-8 py-3.5 rounded-xl border-2 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${backgroundClass}`}
    >
      {label}
      {children}
    </Link>
  );
}

