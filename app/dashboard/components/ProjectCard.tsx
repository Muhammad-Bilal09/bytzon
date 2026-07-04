import React from "react";
import Image from "next/image";
import {
    PencilSquareIcon,
    TrashIcon,
    StarIcon,
} from "@heroicons/react/24/outline";

export interface PortfolioProject {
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

interface ProjectCardProps {
    project: PortfolioProject;
    onEdit: (project: PortfolioProject) => void;
    onDelete: (id: string) => void;
}

const categoryColors: Record<string, string> = {
    "Web App Development": "from-purple-500 to-purple-700",
    "Mobile App Development": "from-blue-500 to-blue-700",
    "Blockchain Development": "from-green-500 to-green-700",
    "AI & Machine Learning": "from-orange-500 to-orange-700",
    "Game Development": "from-pink-500 to-pink-700",
    "Wordpress & Shopify": "from-cyan-500 to-cyan-700",
};

const getCategoryColor = (category: string) => {
    return categoryColors[category] || "from-gray-500 to-gray-700";
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
    project,
    onEdit,
    onDelete,
}) => {
    return (
        <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg border border-gray-200 overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-500 hover:scale-105">
            {/* Image Container with proper aspect ratio */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div
                    className={`aspect-video relative overflow-hidden ${getCategoryColor(
                        project.category
                    )}`}
                >
                    {/* Background overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-black/10 group-hover:from-black/10 group-hover:to-black/20 transition-all duration-500 z-10"></div>

                    {/* Image with proper object-contain */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        <div className="relative w-full h-full max-w-full max-h-full">
                            {/* Using Next.js Image component for better optimization */}
                            {project.imageUrl ? (
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    // sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="transition-transform duration-700"
                                    priority={false}
                                    loading="lazy"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                                    <span className="text-gray-400">No image</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Featured badge */}
                    {project.featured && (
                        <div className="absolute top-3 left-3 z-20 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
                            <StarIcon className="w-3 h-3" />
                            Featured
                        </div>
                    )}

                    {/* View badge */}
                    <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center shadow-lg">
                        <span className="text-purple font-bold text-sm">+</span>
                    </div>

                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                </div>
            </div>

            <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold truncate max-w-[70%]">
                        {project.category}
                    </span>
                    <span className="text-xs text-purple font-semibold flex items-center gap-1 shrink-0">
                        5.0 <span className="text-yellow-500">★</span>
                    </span>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-purple mb-2 line-clamp-1 group-hover:text-purple-600 transition-colors duration-300">
                    {project.title}
                </h4>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {project.summary}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                    {project.tags.slice(0, 3).map((tag, index) => (
                        <span
                            key={index}
                            className="bg-gradient-to-r from-purple/10 to-darkpurple/10 text-purple px-2 py-1 rounded-full text-xs hover:scale-105 transition-transform duration-300 border border-purple/20"
                        >
                            {tag}
                        </span>
                    ))}
                    {project.tags.length > 3 && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs border border-gray-200">
                            +{project.tags.length - 3}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                        {new Date(project.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                        })}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit(project);
                            }}
                            className="inline-flex items-center gap-1 text-xs text-purple hover:text-darkpurple px-3 py-1.5 border border-purple/30 rounded-lg transition-colors hover:bg-purple/5"
                        >
                            <PencilSquareIcon className="w-3 h-3" />
                            Edit
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete(project.id);
                            }}
                            className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-600 px-3 py-1.5 border border-red-100 rounded-lg transition-colors hover:bg-red-50"
                        >
                            <TrashIcon className="w-3 h-3" />
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
