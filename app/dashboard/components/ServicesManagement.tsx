"use client";

import { useEffect, useState } from "react";
import { dashboardManagedServiceSlugs } from "@/data/services";

type ManagedService = {
  id: string;
  title: string;
  summary: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
};

export default function ServicesManagement() {
  const [services, setServices] = useState<ManagedService[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState<Partial<ManagedService>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/services", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load services.");
        return (await response.json()) as ManagedService[];
      })
      .then((items) => {
        if (!active) return;
        const managedServices = items.filter((item) =>
          dashboardManagedServiceSlugs.has(item.slug),
        );
        setServices(managedServices);
        if (managedServices[0]) {
          setSelectedId(managedServices[0].id);
          setForm(managedServices[0]);
        }
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load services.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectService = (id: string) => {
    const service = services.find((item) => item.id === id);
    if (!service) return;
    setSelectedId(id);
    setForm(service);
    setError("");
    setSuccess("");
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch(`/api/services/${selectedId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to save service.");
      setServices((previous) => previous.map((item) => item.id === result.id ? result : item));
      setForm(result);
      setSuccess("Service details saved.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save service.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6 text-gray-600">Loading services…</p>;

  return (
    <section className="mx-auto max-w-5xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
      <p className="mb-6 text-gray-600">
        Edit the seven new growth-marketing service pages and their search metadata. Existing bespoke software-service pages remain unchanged; service names and URLs stay fixed so links remain consistent.
      </p>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{success}</p>}
      <label htmlFor="service-selector" className="mb-2 block text-sm font-semibold text-gray-800">
        Service
      </label>
      <select
        id="service-selector"
        value={selectedId}
        onChange={(event) => selectService(event.target.value)}
        className="mb-6 w-full rounded-lg border border-gray-300 p-3"
      >
        {services.map((service) => (
          <option key={service.id} value={service.id}>{service.title}</option>
        ))}
      </select>

      <form onSubmit={save} className="space-y-5">
        {([
          ["summary", "Short summary"],
          ["description", "Service description"],
          ["metaTitle", "SEO title"],
          ["metaDescription", "Meta description"],
        ] as const).map(([field, label]) => (
          <div key={field}>
            <label htmlFor={field} className="mb-2 block text-sm font-semibold text-gray-800">{label}</label>
            {field === "description" || field === "metaDescription" ? (
              <textarea
                id={field}
                value={form[field] ?? ""}
                onChange={(event) => setForm((previous) => ({ ...previous, [field]: event.target.value }))}
                rows={field === "description" ? 5 : 3}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
              />
            ) : (
              <input
                id={field}
                value={form[field] ?? ""}
                onChange={(event) => setForm((previous) => ({ ...previous, [field]: event.target.value }))}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
              />
            )}
          </div>
        ))}
        <div>
          <label htmlFor="service-title" className="mb-2 block text-sm font-semibold text-gray-800">Display name</label>
          <input
            id="service-title"
            value={form.title ?? ""}
            readOnly
            className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-600"
          />
        </div>
        <button type="submit" disabled={saving} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {saving ? "Saving…" : "Save service"}
        </button>
      </form>
    </section>
  );
}
