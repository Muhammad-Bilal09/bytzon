import Image from "next/image";
import Link from "next/link";

const Digital = () => {
  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-b from-white to-lightblue/10 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue/5 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple/5 rounded-full blur-[90px] opacity-35"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">

          {/* Content Block */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center order-2 lg:order-1">

            <h2 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold leading-tight mb-6 text-gray-900 tracking-tight">
              Software Development Partner For Startups
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              As a leading software engineering agency, Bytzon specializes in enterprise custom software development, hybrid and native mobile apps, full-stack web applications, and tailor-made AI and machine learning integrations. We help startups and scaling enterprises transform complex technical challenges into robust, intuitive digital solutions that accelerate growth and engage users worldwide.
            </p>

            <div className="flex justify-center lg:justify-start">
              <Link href="/contact" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>

          {/* Image Block */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2 relative">
            <div className="relative p-2.5 bg-white border border-gray-150 shadow-2xl rounded-3xl max-w-sm lg:max-w-full">
              <Image
                src="/images/digital/whoweare.png"
                alt="Bytzon - Leading Software Development Company"
                width={815}
                height={691}
                className="rounded-2xl w-full object-cover shadow-inner"
                priority
              />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-br from-blue to-purple rounded-2xl -z-10 hidden lg:block opacity-85"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Digital;