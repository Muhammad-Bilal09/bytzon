"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

const servicesDropdown = [
  [
    "AI-Machine Learning Solutions",
    "Game Development",
    "Wordpress and Shopify Services",
  ],
  [
    "Web App Development",
    "SaaS Product Services",
    "IT Staffing Services",
  ],
  [
    "Blockchain Development",
    "Digital Marketing",
  ],
  [
    "Mobile App Development",
  ],
];

const portfolioDropdown = [
  [
    "Web App Development",
    "Mobile App Development"
  ],
  [
    "AI-Machine Learning Solutions",
    "Game Development"
  ],
  [
    "Wordpress and Shopify Services",
    "Blockchain Development",
  ],
];

const Navbar = () => {
  const pathname = usePathname();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobilePortfolioOpen, setIsMobilePortfolioOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const portfolioTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
      if (portfolioTimeoutRef.current) clearTimeout(portfolioTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleServicesMouseEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 200);
  };

  const handlePortfolioMouseEnter = () => {
    if (portfolioTimeoutRef.current) clearTimeout(portfolioTimeoutRef.current);
    setIsPortfolioOpen(true);
  };

  const handlePortfolioMouseLeave = () => {
    portfolioTimeoutRef.current = setTimeout(() => {
      setIsPortfolioOpen(false);
    }, 200);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    setIsMobilePortfolioOpen(false);
  };

  const toggleMobileServices = () => {
    setIsMobileServicesOpen(!isMobileServicesOpen);
    setIsMobilePortfolioOpen(false);
  };

  const toggleMobilePortfolio = () => {
    setIsMobilePortfolioOpen(!isMobilePortfolioOpen);
    setIsMobileServicesOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <div className="flex flex-shrink-0 items-center">
            <Link href="/" className="flex items-center gap-2.5 group">
              <Image
                src="/images/logos/bytzon_logo.png"
                alt="Bytzon Logo"
                width={100}
                height={50}
                unoptimized
              />
            </Link>
          </div>
          <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
            <Link href="/about">
              <span className="relative group inline-block px-1 text-base font-medium text-gray-700 hover:text-darkpurple transition-colors duration-200 cursor-pointer pb-1">
                About Us
                <span className="absolute bottom-0 left-1 w-0 h-0.5 bg-gradient-to-r from-darkpurple to-purple-600 group-hover:w-20 transition-all duration-300"></span>
              </span>
            </Link>

            {/* Services Dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
            >
              <Link
                className="relative group inline-flex items-center px-1 text-base font-medium text-gray-700 hover:text-darkpurple transition-colors duration-200 pb-1"
                aria-haspopup="true"
                aria-expanded={isServicesOpen}
                href="/services"
              >
                Services
                <ChevronDownIcon
                  className={`ml-2 w-4 h-4 transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""
                    }`}
                />
                <span className="absolute bottom-0 left-1 w-0 h-0.5 bg-gradient-to-r from-darkpurple to-purple-600 group-hover:w-16 transition-all duration-300"></span>
              </Link>
              {isServicesOpen && (
                <div
                  className="fixed left-0 right-0 bg-white shadow-2xl border-t border-gray-200 z-50 animate-in fade-in slide-in-from-top-2 duration-200 mt-6"
                  onMouseEnter={handleServicesMouseEnter}
                  onMouseLeave={handleServicesMouseLeave}
                >
                  <div className="mx-auto w-full max-w-7xl px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                      {servicesDropdown.map((column, colIdx) => (
                        <div key={colIdx} className="space-y-6">
                          {column.map((item, itemIdx) => (
                            <Link
                              key={itemIdx}
                              href={`/services/${item
                                .toLowerCase()
                                .replace(/\s+/g, "-")}`}
                              onClick={() => setIsServicesOpen(false)}
                              className="group/item block transition-all duration-300 hover:translate-x-2"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-gray-700 text-base font-medium leading-relaxed hover:text-darkpurple transition-colors duration-200">
                                  {item}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Portfolio Dropdown */}
            <div
              ref={portfolioRef}
              className="relative"
              onMouseEnter={handlePortfolioMouseEnter}
              onMouseLeave={handlePortfolioMouseLeave}
            >
              <Link
                className="relative group inline-flex items-center px-1 text-base font-medium text-gray-700 hover:text-darkpurple transition-colors duration-200 pb-1"
                aria-haspopup="true"
                aria-expanded={isPortfolioOpen}
                href={"/portfolio"}
              >
                Portfolio
                <ChevronDownIcon
                  className={`ml-2 w-4 h-4 transition-transform duration-300 ${isPortfolioOpen ? "rotate-180" : ""
                    }`}
                />
                <span className="absolute bottom-0 left-1 w-0 h-0.5 bg-gradient-to-r from-darkpurple to-purple-600 group-hover:w-20 transition-all duration-300"></span>
              </Link>
              {isPortfolioOpen && (
                <div
                  className="fixed left-0 right-0 bg-white shadow-2xl border-t border-gray-200 z-50 animate-in fade-in slide-in-from-top-2 duration-200 mt-6"
                  onMouseEnter={handlePortfolioMouseEnter}
                  onMouseLeave={handlePortfolioMouseLeave}
                >
                  <div className="mx-auto w-full max-w-7xl px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                      {portfolioDropdown.map((column, colIdx) => (
                        <div key={colIdx} className="space-y-6">
                          {column.map((item, itemIdx) => (
                            <Link
                              key={itemIdx}
                              href={`/portfolio/${item
                                .toLowerCase()
                                .replace(/\s+/g, "-")
                                .replace(/&/g, "and")}`}
                              onClick={() => setIsPortfolioOpen(false)}
                              className="group/item block transition-all duration-300 hover:translate-x-2"
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-gray-700 text-base font-medium leading-relaxed hover:text-darkpurple transition-colors duration-200">
                                  {item}
                                </span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/career">
              <span className="relative group inline-block px-1 text-base font-medium text-gray-700 hover:text-darkpurple transition-colors duration-200 cursor-pointer pb-1">
                Careers
                <span className="absolute bottom-0 left-1 w-0 h-0.5 bg-gradient-to-r from-darkpurple to-purple-600 group-hover:w-16 transition-all duration-300"></span>
              </span>
            </Link>
          </div>

          <Link
            href="/contact"
            className="hidden lg:flex text-base font-semibold bg-darkpurple text-white py-2 px-6 rounded-full hover:bg-navyblue transition-all duration-200 shadow-md hover:shadow-lg flex-shrink-0"
          >
            Contact us
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-darkpurple hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden bg-white border-t border-gray-200 animate-in fade-in slide-in-from-top-2 duration-300 fixed inset-0 top-16 sm:top-20 z-40 overflow-y-auto"
        >
          <div className="px-4 py-4 space-y-1 h-full pb-20">
            <Link href="/about" onClick={closeMobileMenu}>
              <span className="block relative group px-4 py-4 rounded-lg text-base font-medium text-gray-700 hover:text-darkpurple hover:bg-gray-50 transition-all duration-200 border-b border-purple">
                About Us
                <span className="absolute bottom-3 left-4 w-0 h-1 bg-darkpurple group-hover:w-16 transition-all duration-300"></span>
              </span>
            </Link>

            {/* Mobile Services Dropdown */}
            <div className="border-b border-gray-100">
              <button
                onClick={toggleMobileServices}
                className="w-full relative group flex items-center justify-between px-4 py-4 rounded-lg text-base font-medium text-gray-700 hover:text-darkpurple hover:bg-gray-50 transition-all duration-200"
                aria-haspopup="true"
                aria-expanded={isMobileServicesOpen}
              >
                <span>Services</span>
                <ChevronDownIcon
                  className={`w-5 h-5 transition-transform duration-300 ${isMobileServicesOpen ? "rotate-180" : ""
                    }`}
                />
                <span className="absolute bottom-3 left-4 w-0 h-1 bg-darkpurple group-hover:w-12 transition-all duration-300"></span>
              </button>
              {isMobileServicesOpen && (
                <div className="mt-1 space-y-1 bg-gray-50 rounded-lg mx-2 mb-2 animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                  {servicesDropdown.flat().map((item, index) => (
                    <Link
                      key={index}
                      href={`/services/${item
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      onClick={closeMobileMenu}
                      className="group/item block py-3 px-4 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-200 border-b border-purple last:border-b-0"
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-gray-700 text-sm font-medium hover:text-darkpurple transition-colors duration-200 leading-relaxed">
                          {item}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Portfolio Dropdown */}
            <div className="border-b border-gray-100">
              <button
                onClick={toggleMobilePortfolio}
                className="w-full relative group flex items-center justify-between px-4 py-4 rounded-lg text-base font-medium text-gray-700 hover:text-darkpurple hover:bg-gray-50 transition-all duration-200"
                aria-haspopup="true"
                aria-expanded={isMobilePortfolioOpen}
              >
                <span>Portfolio</span>
                <ChevronDownIcon
                  className={`w-5 h-5 transition-transform duration-300 ${isMobilePortfolioOpen ? "rotate-180" : ""
                    }`}
                />
                <span className="absolute bottom-3 left-4 w-0 h-1 bg-darkpurple group-hover:w-16 transition-all duration-300"></span>
              </button>
              {isMobilePortfolioOpen && (
                <div className="mt-1 space-y-1 bg-gray-50 rounded-lg mx-2 mb-2 animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                  {portfolioDropdown.flat().map((item, index) => (
                    <Link
                      key={index}
                      href={`/portfolio/${item
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/&/g, "and")}`}
                      onClick={closeMobileMenu}
                      className="group/item block py-3 px-4 rounded-lg hover:bg-white hover:shadow-sm transition-all duration-200 border-b border-purple last:border-b-0"
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-gray-700 text-sm font-medium hover:text-darkpurple transition-colors duration-200 leading-relaxed">
                          {item}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/career" onClick={closeMobileMenu}>
              <span className="block relative group px-4 py-4 rounded-lg text-base font-medium text-gray-700 hover:text-darkpurple hover:bg-gray-50 transition-all duration-200 border-b border-purple">
                Careers
                <span className="absolute bottom-3 left-4 w-0 h-1 bg-darkpurple group-hover:w-12 transition-all duration-300"></span>
              </span>
            </Link>

            <div className="pt-6 mt-4 px-4">
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="w-full block text-center text-base font-semibold bg-darkpurple text-white py-4 px-4 rounded-full hover:bg-navyblue transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
