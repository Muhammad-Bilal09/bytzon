"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRightIcon, HomeIcon } from "@heroicons/react/24/solid";
import JsonLd from "@/components/JsonLd";

export default function Breadcrumbs() {
    const pathname = usePathname();

    if (pathname === "/") return null;

    const pathSegments = pathname.split("/").filter((segment) => segment);

    const breadcrumbs = pathSegments.map((segment, index) => {
        const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
        const titleCaseLabel = segment
            .replace(/-/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());
        const label = titleCaseLabel.replace(/\b(seo|aso|oem|dsp)\b/gi, (acronym) =>
            acronym.toUpperCase(),
        );
        return { label, href };
    });

    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.bytzon.com"
            },
            ...breadcrumbs.map((crumb, index) => ({
                "@type": "ListItem",
                "position": index + 2,
                "name": crumb.label,
                "item": `https://www.bytzon.com${crumb.href}`
            }))
        ]
    };

    return (
        <nav aria-label="Breadcrumb" className="py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <JsonLd data={schema} />
            <ol className="flex items-center space-x-2 text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
                <li>
                    <Link href="/" className="text-gray-400 hover:text-purple transition-colors flex items-center">
                        <HomeIcon className="w-4 h-4" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>
                {breadcrumbs.map((crumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    return (
                        <li key={crumb.href} className="flex items-center">
                            <ChevronRightIcon className="w-4 h-4 mx-2 text-gray-300" />
                            {isLast ? (
                                <span className="font-medium text-purple" aria-current="page">
                                    {crumb.label}
                                </span>
                            ) : (
                                <Link
                                    href={crumb.href}
                                    className="hover:text-purple transition-colors"
                                >
                                    {crumb.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
