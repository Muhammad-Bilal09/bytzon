import Image from "next/image";
import Link from "next/link";
import facebook from "@/assets/tech_stack/facebook.svg";
import linkdin from "@/assets/tech_stack/linkdin.svg";
import instagram from "@/assets/tech_stack/instagram.svg";
import freelancer from "@/assets/tech_stack/freelancer.svg";
import SocialLink from "../atom/socialLinks";

interface ProductType {
  id: number;
  section: string;
  link: Array<{ name: string; href: string }>;
}

const socialLinks = [
  {
    href: "https://www.facebook.com/profile.php?id=61560008387397",
    src: facebook,
    width: 12,
  },
  {
    href: "https://www.linkedin.com/company/bytzon",
    src: linkdin,
    width: 20,
  },
  {
    href: "https://www.instagram.com/bytzon.tech",
    src: instagram,
    width: 20,
  },
  {
    href: "https://www.freelancer.com/u/mrabdullahsaigal",
    src: freelancer,
    width: 20,
  },
];

const products: ProductType[] = [
  {
    id: 1,
    section: "Quick Links",
    link: [
      { name: "Home", href: "/" },
      { name: "About Us", href: "/about" },
      { name: "Contact", href: "/contact" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    id: 2,
    section: "Services",
    link: [
      { name: "Web Development", href: "/services/web-app-development" },
      { name: "Mobile Apps", href: "/services/mobile-app-development" },
      {
        name: "Blockchain Development",
        href: "/services/blockchain-development",
      },
      {
        name: "AI/ML Solutions",
        href: "/services/ai-machine-learning-solutions",
      },
      { name: "Digital Marketing", href: "/services/digital-marketing" },
      { name: "Game Development", href: "/services/game-development" },
      { name: "SaaS Solutions", href: "/services/saas-product-services" },
      { name: "WordPress & CMS", href: "/services/wordpress-and-shopify-services" },
    ],
  },
  {
    id: 3,
    section: "Portfolio",
    link: [
      { name: "Web Apps", href: "/portfolio/web-app-development" },
      { name: "Mobile Apps", href: "/portfolio/mobile-app-development" },
      { name: "AI/ML Solutions", href: "/portfolio/ai-machine-learning-solutions" },
      { name: "Blockchain", href: "/portfolio/blockchain-development" },
    ],
  },
];

const Footer = () => {
  return (
    <div className="bg-[#0B0F19] border-t border-white/5">
      <div className="mx-auto max-w-7xl pt-16 pb-8 px-6 lg:pt-24 lg:pb-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logos/bytzon_logo.png"
                alt="Bytzon Logo"
                width={100}
                height={50}
                unoptimized
              />
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Bytzon is a next-generation software development agency specializing in custom web applications, mobile app engineering, artificial intelligence, and scalable enterprise architectures.
            </p>

            {/* <div className="flex space-x-4">
              {socialLinks.map((value, index) => (
                <SocialLink
                  key={index}
                  href={value.href}
                  src={value.src}
                  width={value.width}
                />
              ))}
            </div> */}
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12">
            {/* Quick Links */}
            <div className="group relative">
              <p className="text-white text-base font-bold mb-4">
                {products[0].section}
              </p>
              <ul className="space-y-2.5">
                {products[0].link.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-200 block py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="group relative">
              <p className="text-white text-base font-bold mb-4">
                {products[1].section}
              </p>
              <ul className="space-y-2.5">
                {products[1].link.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-200 block py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="group relative">
              <p className="text-white text-base font-bold mb-4">
                {products[2].section}
              </p>
              <ul className="space-y-2.5">
                {products[2].link.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors duration-200 block py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Information */}
            <div className="group relative">
              <p className="text-white text-base font-bold mb-4">
                Contact
              </p>
              <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:contact@bytzon.com"
                    className="hover:text-white transition-colors duration-200"
                  >
                    contact@bytzon.com
                  </a>
                </p>
                <p>
                  <strong>Phone:</strong>{" "}
                  <a
                    href="tel:+923001464412"
                    className="hover:text-white transition-colors duration-200"
                  >
                    +923001464412
                  </a>
                </p>
                {/* <p>
                  <strong>Address:</strong> 30 N Gould St 39672 Sheridan, WY, 82801, USA
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 bg-[#080B13]">
        <div className="mx-auto max-w-7xl py-6 px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <span className="text-gray-500 text-xs sm:text-sm">
                © 2026 Bytzon Technologies. All rights reserved.
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <Link href="/privacy-policy">
                <span className="text-gray-500 text-xs sm:text-sm hover:text-white transition-colors duration-200 block">
                  Privacy policy
                </span>
              </Link>
              <div className="hidden sm:block h-3.5 w-px bg-white/10"></div>
              <Link href="/terms-conditions">
                <span className="text-gray-500 text-xs sm:text-sm hover:text-white transition-colors duration-200 block">
                  Terms & conditions
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;