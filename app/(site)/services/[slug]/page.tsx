import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { services } from "@/data/services";
import { prisma } from "@/lib/prisma";
import GrowthServiceContent from "@/app/components/ServicesPage/GrowthServiceContent";

type ServicePageProps = {
  params: { slug: string };
};

export const dynamic = "force-dynamic";

const servicesWithExistingPages = new Set([
  "ai-machine-learning-solutions",
  "blockchain-development",
  "digital-marketing",
  "game-development",
  "it-staffing-services",
  "mobile-app-development",
  "saas-product-services",
  "web-app-development",
  "wordpress-and-shopify-services",
]);

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services.find((item) => item.slug === params.slug);
  if (!service) return {};
  const savedService = await prisma.service.findUnique({
    where: { slug: params.slug },
  });
  const title = savedService?.metaTitle ?? service.metaTitle;
  const description = savedService?.metaDescription ?? service.metaDescription;

  return {
    title,
    description,
    alternates: { canonical: `https://www.bytzon.com/services/${service.slug}` },
    openGraph: {
      title,
      description,
      url: `https://www.bytzon.com/services/${service.slug}`,
      siteName: "Bytzon",
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const service = services.find((item) => item.slug === params.slug);
  if (!service || servicesWithExistingPages.has(service.slug)) notFound();
  const savedService = await prisma.service.findUnique({
    where: { slug: params.slug },
  });
  const title = service.name;
  const formattedTitle = title.replace(/\b(seo|aso|oem|dsp)\b/gi, (acronym) =>
    acronym.toUpperCase(),
  );
  const summary = savedService?.summary ?? service.summary;
  const description = savedService?.description ?? service.description;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description: savedService?.metaDescription ?? service.metaDescription,
          provider: {
            "@type": "Organization",
            name: "Bytzon",
            url: "https://www.bytzon.com",
          },
          url: `https://www.bytzon.com/services/${service.slug}`,
          areaServed: "Worldwide",
        }}
      />
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-purple-950 px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/services"
            className="mb-8 inline-flex text-sm font-semibold text-purple-200 transition hover:text-white"
          >
            Services
          </Link>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-purple-200">
            Bytzon services
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200 sm:text-xl">
            {summary}
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-8"
          >
            Discuss your project
          </Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-950">
            A clear plan for {formattedTitle}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            {description}
          </p>
        </div>
        <aside className="rounded-2xl border border-purple/15 bg-purple/5 p-7">
          <h2 className="text-xl font-bold text-gray-950">Let&apos;s talk</h2>
          <p className="mt-3 leading-relaxed text-gray-600">
            Share your goals and constraints. We&apos;ll discuss a practical next
            step for your team.
          </p>
          <Link href="/contact" className="btn-secondary mt-6">
            Contact Bytzon
          </Link>
        </aside>
      </section>
      {service.growthDetails && (
        <GrowthServiceContent
          serviceName={formattedTitle}
          details={service.growthDetails}
        />
      )}
    </main>
  );
}
