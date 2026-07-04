"use client"
import { BriefcaseIcon, EnvelopeIcon   } from '@heroicons/react/24/solid';
import Link from "next/link";

export default function CareersContactSection () {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-stretch">
        
        {/* Careers Card */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950">Join Our Team</h3>
            <p className="text-sm sm:text-base leading-relaxed text-gray-500">
              Ready to make an impact and work with leading developers, designers, and innovators? Let&apos;s connect!
            </p>
          </div>
          <Link href={"/career"} className="mt-8">
            <button className="bg-gradient-to-r from-blue to-purple text-white px-8 py-3 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
              Careers
              <BriefcaseIcon className="w-5 h-5" />
            </button>
          </Link>
        </div>

        {/* Contact Card */}
        <div className="bg-white border border-gray-150 rounded-3xl p-8 sm:p-10 shadow-sm hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center justify-between">
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950">Let&apos;s Talk</h3>
            <p className="text-sm sm:text-base leading-relaxed text-gray-500">
              We are always excited to take on new projects and engineer visionary products to the next level.
            </p>
          </div>
          <Link href={"/contact"} className="mt-8">
            <button className="bg-gradient-to-r from-blue to-purple text-white px-8 py-3 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:shadow-xl hover:shadow-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
              Contact Us
              <EnvelopeIcon className="w-5 h-5" />
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
}