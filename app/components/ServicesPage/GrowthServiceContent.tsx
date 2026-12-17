import Link from "next/link";
import type { ServiceDefinition } from "@/data/services";

type GrowthServiceDetails = NonNullable<ServiceDefinition["growthDetails"]>;

export default function GrowthServiceContent({
  serviceName,
  details,
}: {
  serviceName: string;
  details: GrowthServiceDetails;
}) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-gray-950">
            What {serviceName} includes
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            {details.includes}
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-7">
            <h3 className="text-xl font-bold text-gray-950">Deliverables</h3>
            <ul className="mt-5 space-y-3 text-gray-600">
              {details.deliverables.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-7">
            <h3 className="text-xl font-bold text-gray-950">Our process</h3>
            <ol className="mt-5 space-y-4 text-gray-600">
              {details.process.map((item, index) => (
                <li key={item} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple/10 text-sm font-bold text-purple">
                    {index + 1}
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-gray-950">
              Channels and platforms
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {details.channels.map((channel) => (
                <span
                  key={channel}
                  className="rounded-full border border-purple/15 bg-white px-4 py-2 text-sm font-medium text-gray-700"
                >
                  {channel}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-950">Who it is for</h2>
            <ul className="mt-5 space-y-3 text-gray-600">
              {details.audience.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-purple" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-950">
          Frequently asked questions
        </h2>
        <div className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
          {details.faqs.map(({ question, answer }) => (
            <details key={question} className="py-5">
              <summary className="cursor-pointer font-semibold text-gray-900">
                {question}
              </summary>
              <p className="mt-3 leading-relaxed text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue via-brightpurple to-purple px-4 py-12 text-center text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">Ready to discuss {serviceName}?</h2>
          <p className="mt-4 leading-relaxed text-white/90">
            Tell us what you are trying to achieve. We will help you identify a
            practical next step and a scope that fits your goals.
          </p>
          <Link href="/contact" className="btn-secondary mt-7">
            Talk to Bytzon
          </Link>
        </div>
      </section>
    </>
  );
}
