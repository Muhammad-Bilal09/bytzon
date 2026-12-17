"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { services } from "@/data/services";
import type { ServiceDefinition } from "@/data/services";

export default function ServicesGrid() {
  const [serviceItems, setServiceItems] = useState<ServiceDefinition[]>(services);

  useEffect(() => {
    let active = true;
    fetch("/api/services", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load service details.");
        return (await response.json()) as Array<Pick<ServiceDefinition, "slug" | "summary">>;
      })
      .then((items) => {
        if (!active) return;
        const summaries = new Map(items.map((item) => [item.slug, item.summary]));
        setServiceItems(
          services.map((service) => ({
            ...service,
            summary: summaries.get(service.slug) ?? service.summary,
          })),
        );
      })
      .catch((error: unknown) => {
        console.error("Service catalog could not be refreshed:", error);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-purple">
          What we do
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
          Services built around your next step
        </h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {serviceItems.map((service) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group flex min-h-56 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple/30 hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple">
              {service.name}
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-gray-600">
              {service.summary}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-purple">
              Explore service
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
