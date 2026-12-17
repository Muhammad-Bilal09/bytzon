import Link from "next/link";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { services } from "@/data/services";

export default function GrowthServices() {
  const growthServices = services.filter((service) => service.growthDetails);

  return (
    <section className="bg-gray-50 py-16 sm:py-20" id="growth-services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-purple">
            Growth services
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
            Grow your reach and results
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            Find the right support for discovery, acquisition, and measurable
            digital growth.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {growthServices.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex min-h-52 flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple/30 hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple">
                {service.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                {service.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple">
                Explore service
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
