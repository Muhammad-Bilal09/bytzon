"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ProjectCard } from "../components/ProjectCard";
import {
  PlusIcon,
  TrashIcon,
  ArrowPathIcon,
  CloudArrowUpIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

interface PortfolioProject {
  id: string;
  title: string;
  summary: string;
  description?: string | null;
  category: string;
  imageUrl: string;
  liveUrl?: string | null;
  tags: string[];
  featured: boolean;
  createdAt: string;
}

const serviceOptions = [
  "Web App Development",
  "Mobile App Development",
  "Blockchain Development",
  "AI & Machine Learning",
  "Game Development",
  // "IT Staffing Services",
  // "Digital Marketing",
  "Wordpress & Shopify",
  // "SaaS Product Services",
  "IT Staffing Services",
];

const defaultFormState = {
  title: "",
  summary: "",
  description: "",
  category: "",
  imageUrl: "",
  liveUrl: "",
  tags: "",
  featured: false,
};

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [formData, setFormData] = useState(defaultFormState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const categorizedCounts = useMemo(() => {
    return projects.reduce<Record<string, number>>((acc, project) => {
      acc[project.category] = (acc[project.category] ?? 0) + 1;
      return acc;
    }, {});
  }, [projects]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/projects");
      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data: PortfolioProject[] = await response.json();
      setProjects(data);
    } catch (err: any) {
      setError(err.message ?? "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> & {
      target: { type?: string; checked?: boolean };
    }
  ) => {
    const { name, type } = e.target;
    const value = type === 'checkbox'
      ? (e.target as HTMLInputElement).checked
      : e.target.value;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file (JPEG, PNG, WebP, etc.)');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/projects/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Failed to upload image');
      }

      const { url } = await response.json();

      setFormData(prev => ({
        ...prev,
        imageUrl: url
      }));

      setSuccess('Image uploaded successfully!');
    } catch (err: any) {
      setError(err.message || 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const resetForm = () => {
    setFormData(defaultFormState);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        title: formData.title,
        summary: formData.summary,
        description: formData.description,
        category: formData.category,
        imageUrl: formData.imageUrl,
        liveUrl: formData.liveUrl,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        featured: formData.featured,
      };

      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || "Failed to save project");
      }

      setSuccess(editingId ? "Project updated successfully!" : "Project created successfully!");
      resetForm();
      fetchProjects();
    } catch (err: any) {
      setError(err.message ?? "Failed to save project");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project: PortfolioProject) => {
    setEditingId(project.id);
    setFormData({
      title: project.title,
      summary: project.summary,
      description: project.description ?? "",
      category: project.category,
      imageUrl: project.imageUrl,
      liveUrl: project.liveUrl ?? "",
      tags: project.tags.join(", "),
      featured: project.featured,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;

    setDeleting(true);
    try {
      const response = await fetch(`/api/projects/${confirmDeleteId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete project");
      }

      setSuccess("Project deleted successfully!");
      setConfirmDeleteId(null);
      fetchProjects();
    } catch (err: any) {
      setError(err.message ?? "Failed to delete project");
    } finally {
      setDeleting(false);
    }
  };
  const renderImage = (imageUrl: string, alt: string, className: string) => {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={imageUrl}
          alt={alt}
          fill
          className="object-cover"
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-lg border border-purple rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4 shadow-lg">
            <div className="w-2 h-2 bg-purple rounded-full animate-pulse"></div>
            <span className="text-purple font-semibold text-sm">
              PORTFOLIO PROJECTS MANAGEMENT
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3">
            Manage Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-lightpurple block">
              Portfolio Projects
            </span>
          </h1>

          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Add, edit, and manage your portfolio projects. Featured projects will be highlighted on the main portfolio page.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden border border-gray-200 mb-8">
          <div className="p-4 sm:p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                {editingId ? "✏️ Edit Project" : "➕ Add New Project"}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm text-purple hover:underline"
                >
                  Cancel Editing
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 sm:gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-purple focus:border-transparent"
                    placeholder="Enter project title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Highlight Summary *
                  </label>
                  <input
                    type="text"
                    name="summary"
                    value={formData.summary}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-purple focus:border-transparent"
                    placeholder="Brief project summary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-purple focus:border-transparent resize-none"
                  placeholder="Detailed project description..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-purple focus:border-transparent"
                  >
                    <option value="">Select category</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Image *
                  </label>
                  <div className="space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple focus:border-transparent file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:font-medium file:bg-purple/10 file:text-purple"
                    />
                    {uploading && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <ArrowPathIcon className="w-4 h-4 animate-spin" />
                        Uploading image...
                      </div>
                    )}
                    {formData.imageUrl && !uploading && (
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <CloudArrowUpIcon className="w-4 h-4" />
                        Image ready!
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="React, Next.js, MongoDB"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-purple focus:border-transparent"
                  />
                </div>
                <div className="flex items-center justify-center">
                  <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-purple focus:ring-purple w-5 h-5"
                    />
                    <span className="flex items-center gap-2">
                      <StarIcon className="w-5 h-5 text-yellow-500" />
                      Feature on Portfolio
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="submit"
                  disabled={saving || uploading || !formData.imageUrl}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple to-darkpurple text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  ) : (
                    <PlusIcon className="w-5 h-5" />
                  )}
                  {editingId ? "Update Project" : "Add Project"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2"
                  >
                    Reset Form
                  </button>
                )}
              </div>
            </form>

            {/* Success and Error Messages */}
            {success && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 mt-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-green-800">{success}</p>
                  </div>
                  <div className="ml-auto pl-3">
                    <button
                      onClick={() => setSuccess(null)}
                      className="inline-flex rounded-md p-1.5 text-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
                    >
                      <span className="sr-only">Dismiss</span>
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 mt-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-red-800">{error}</p>
                  </div>
                  <div className="ml-auto pl-3">
                    <button
                      onClick={() => setError(null)}
                      className="inline-flex rounded-md p-1.5 text-red-500 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mb-8">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-purple mb-4 sm:mb-6 flex items-center gap-2">
            All Projects
          </h3>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple mx-auto"></div>
              <p className="text-purple mt-4">Loading projects...</p>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-12 bg-white/80 backdrop-blur-lg rounded-2xl border border-gray-200">
              <p className="text-gray-500 text-lg mb-4">No projects available.</p>
              <p className="text-gray-400 text-sm">Add your first project above to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onEdit={handleEdit}
                  onDelete={() => setConfirmDeleteId(project.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-6 max-w-md w-full">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              Delete Project?
            </h4>
            <p className="text-sm text-gray-500 mb-6">
              This action cannot be undone and will remove the project from your portfolio.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setConfirmDeleteId(null)}
                disabled={deleting}
                className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-1 text-sm bg-red-500 bg-purple text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {deleting ? (
                  <ArrowPathIcon className="w-4 h-4 animate-spin" />
                ) : (
                  <TrashIcon className="w-4 h-4" />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}