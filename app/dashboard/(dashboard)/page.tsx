"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Bars3Icon,
  XMarkIcon,
  BriefcaseIcon,
  ArrowRightStartOnRectangleIcon,
  InboxIcon,
  NewspaperIcon,
  ClipboardDocumentListIcon,
  CogIcon,
  WrenchScrewdriverIcon,
  KeyIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import Dashboard from "@/app/dashboard/components/dashboardPage";
import Projects from "@/app/dashboard/projects/page";
import Careers from "@/app/dashboard/careerPage/page";
import JobApplicationsPage from "@/app/dashboard/job-applications/page";
import ArticlesDashboard from "../blogs/page";
import Contact from "@/app/dashboard/contacts/page";
import ServicesManagement from "@/app/dashboard/components/ServicesManagement";
import SecuritySettings from "@/app/dashboard/components/SecuritySettings";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const [activePage, setActivePage] = useState("Form Submissions");

  useEffect(() => {
    const saved = localStorage.getItem("dashboardActivePage");
    if (saved) {
      setActivePage(saved);
    }
  }, []); // Run only once on mount

  useEffect(() => {
    if (activePage) {
      localStorage.setItem("dashboardActivePage", activePage);
    }
  }, [activePage]);
  const router = useRouter();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    // { label: "Dashboard", icon: HomeIcon,},
    { label: "Form Submissions", icon: InboxIcon },
    { label: "Blog", icon: NewspaperIcon },
    { label: "Careers", icon: BriefcaseIcon },
    { label: "Job Applications", icon: ClipboardDocumentListIcon },
    { label: "Projects", icon: CogIcon },
    { label: "Services", icon: WrenchScrewdriverIcon },
    { label: "Security", icon: KeyIcon },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node) &&
        overlayRef.current &&
        overlayRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNavigation = (label: string) => {
    setActivePage(label);
    setIsOpen(false);
    // router.push(path);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);
      const response = await fetch("/api/auth/login", {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to logout");
      }

      router.replace("/dashboard/login");
      router.refresh();
      setTimeout(() => {
        window.location.href = "/dashboard/login";
      }, 100);
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to logout. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const renderPageContent = () => {
    switch (activePage) {
      // case "Dashboard":
      //   return <Dashboard />;
      case "Form Submissions":
        return <Contact />;
      case "Blog":
        return <ArticlesDashboard />;
      case "Careers":
        return <Careers />;
      case "Job Applications":
        return <JobApplicationsPage />;
      case "Projects":
        return <Projects />;
      case "Services":
        return <ServicesManagement />;
      case "Security":
        return <SecuritySettings />;

      default:
        return <Contact />;
    }
  };

  return (
    <div className="flex bg-gray-50 flex-col lg:flex-row">
      <div
        ref={sidebarRef}
        className={`fixed inset-y-0 left-0 z-40 bg-gradient-to-b from-purple to-darkpurple text-white w-64 transform transition-all duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-softpurple flex-shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="flex items-center gap-2 group">
                <Image
                  src="/images/logos/bytzon_logo.png"
                  alt="Bytzon Logo"
                  width={100}
                  height={50}
                  unoptimized
                  className="brightness-0 invert"
                />
                <span className="block text-[10px] text-purple-200 font-semibold tracking-wider uppercase bg-white/10 px-2 py-0.5 rounded-md ml-1">
                  Admin
                </span>
              </div>
            </div>
            <button
              className="lg:hidden text-gray-200 hover:text-white transition-colors p-1 flex-shrink-0"
              onClick={closeSidebar}
            >
              <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <nav className="flex-1 p-3 sm:p-4 overflow-y-auto">
            <div className="space-y-1 sm:space-y-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className={`flex items-center w-full gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl transition-all duration-200 text-xs sm:text-sm md:text-base ${activePage === item.label
                    ? "bg-white text-purple shadow-lg"
                    : "text-gray-200 hover:bg-softpurple hover:text-white"
                    }`}
                  onClick={() => handleNavigation(item.label)}
                >
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="font-medium truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </nav>

          <div className="p-3 sm:p-4 border-t border-softpurple flex-shrink-0">
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center w-full gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 text-gray-200 hover:bg-red-600 hover:text-white rounded-lg sm:rounded-xl transition-all duration-200 text-xs sm:text-sm md:text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <ArrowRightStartOnRectangleIcon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="font-medium truncate">
                {isLoggingOut ? "Logging out..." : "Logout"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeSidebar}
        ></div>
      )}
      <div className="flex-1 flex flex-col min-w-0 w-full lg:w-auto lg:ml-64">
        <header className="sticky top-0 bg-white shadow-sm z-20 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between p-3 sm:p-4 md:p-6">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <button
                className="p-1.5 sm:p-2 text-gray-600 hover:text-purple hover:bg-gray-100 rounded-lg transition-colors lg:hidden flex-shrink-0"
                onClick={() => setIsOpen(!isOpen)}
              >
                <Bars3Icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 truncate">
                {activePage}
              </h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple to-darkpurple rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xs sm:text-sm text-white font-semibold">
                    AB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-3 sm:p-4 md:p-6">{renderPageContent()}</main>
      </div>
    </div>
  );
};

export default Sidebar;