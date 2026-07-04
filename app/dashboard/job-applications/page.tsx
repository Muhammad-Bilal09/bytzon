"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  DocumentArrowDownIcon,
  DocumentTextIcon,
  CheckIcon,
  XMarkIcon,
  EnvelopeIcon,
  PhoneIcon,
  UserIcon,
  BriefcaseIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

interface Application {
  id: string;
  fullName: string;
  fatherName: string;
  gender: string;
  phone: string;
  email: string;
  position: string;
  resume: string;
  coverLetter?: string | null;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  jobId?: string | null;
  job?: {
    id: string;
    title: string;
    location: string;
    type: string;
  } | null;
}

function JobApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [positionFilter, setPositionFilter] = useState("all");
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [coverLetterModal, setCoverLetterModal] = useState<{
    name: string;
    coverLetter: string;
    position: string;
  } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Filter applications based on search and filters
  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.position.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || application.status === statusFilter;
    const matchesPosition =
      positionFilter === "all" || application.position === positionFilter;

    return matchesSearch && matchesStatus && matchesPosition;
  });

  const fetchApplications = async () => {
    try {
      const response = await fetch("/api/applications");
      if (!response.ok) {
        throw new Error("Failed to load applications");
      }
      const data: Application[] = await response.json();
      setApplications(data);
    } catch (err: any) {
      setError(err.message || "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateApplicationStatus = async (
    applicationId: string,
    status: Application["status"]
  ) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || "Unable to update application status."
        );
      }

      const updated = await response.json();
      setApplications((prev) =>
        prev.map((app) =>
          app.id === applicationId ? { ...app, status: updated.status } : app
        )
      );
      return true;
    } catch (err: any) {
      alert(err.message || "Failed to update application.");
      return false;
    }
  };

  const handleAcceptApplication = (applicationId: string) => {
    updateApplicationStatus(applicationId, "accepted");
  };

  const handleRejectApplication = (applicationId: string) => {
    updateApplicationStatus(applicationId, "rejected");
  };

  const handleStatusChange = async (
    applicationId: string,
    newStatus: Application["status"],
    currentStatus: Application["status"]
  ) => {
    if (newStatus === currentStatus || updatingId === applicationId) return;

    setUpdatingId(applicationId);
    const success = await updateApplicationStatus(applicationId, newStatus);
    if (!success) {
      alert("Unable to update status. Please try again.");
    }
    setUpdatingId(null);
  };

  const handleDeleteApplication = async (applicationId: string) => {
    setDeleteConfirmId(applicationId);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteApplication = async () => {
    if (!deleteConfirmId) return;

    setDeletingId(deleteConfirmId);
    setShowDeleteConfirm(false);
    try {
      const response = await fetch(`/api/applications/${deleteConfirmId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete application");
      }

      // Refresh the applications list
      fetchApplications();
      setSuccessMessage("Application deleted successfully!");
      setTimeout(() => setSuccessMessage(null), 5000); // Hide after 5 seconds
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete application. Please try again.");
    } finally {
      setDeletingId(null);
      setDeleteConfirmId(null);
    }
  };

  const cancelDeleteApplication = () => {
    setShowDeleteConfirm(false);
    setDeleteConfirmId(null);
  };

  const handleDownloadResume = async (application: Application) => {
    try {
      if (!application.resume) {
        alert("No resume link provided.");
        return;
      }

      const fileName = `${application.fullName.replace(
        /\s+/g,
        "_"
      )}_Resume.pdf`;

      if (application.resume.includes("cloudinary.com")) {
        const response = await fetch(application.resume);
        if (!response.ok) {
          throw new Error("Failed to fetch file");
        }

        const blob = await response.blob();
        const blobUrl = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(blobUrl);
      } else {
        const link = document.createElement("a");
        link.href = application.resume;
        link.download = fileName;
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error("Download error:", error);
      window.open(application.resume, "_blank");
    }
  };

  const toggleRowExpand = (applicationId: string) => {
    setExpandedRow(expandedRow === applicationId ? null : applicationId);
  };

  const openCoverLetterModal = (application: Application) => {
    if (!application.coverLetter) {
      alert("No cover letter was provided for this application.");
      return;
    }

    setCoverLetterModal({
      name: application.fullName,
      coverLetter: application.coverLetter,
      position: application.position,
    });
  };

  const closeCoverLetterModal = () => setCoverLetterModal(null);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", label: "Pending" },
      accepted: { color: "bg-green-100 text-green-800", label: "Accepted" },
      rejected: { color: "bg-red-100 text-red-800", label: "Rejected" },
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <span
        className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${config.color}`}
      >
        {config.label}
      </span>
    );
  };

  const getGenderBadge = (gender: string) => {
    return gender === "Male" ? (
      <span className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-800">
        Male
      </span>
    ) : (
      <span className="px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-pink-100 text-pink-800">
        Female
      </span>
    );
  };

  const positions = useMemo(
    () => Array.from(new Set(applications.map((app) => app.position))),
    [applications]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-4 border-purple border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-600 text-sm sm:text-base">
            Loading applications...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white border border-red-200 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 max-w-md text-center">
          <h2 className="text-lg sm:text-xl font-bold text-red-600 mb-2">
            Unable to load applications
          </h2>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-purple text-white rounded-lg hover:bg-darkpurple transition text-sm sm:text-base"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
              Job{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-darkpurple">
                Applications
              </span>
            </h1>
            {successMessage && (
              <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                {successMessage}
              </div>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">
                    Total Applications
                  </p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1">
                    {applications.length}
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BriefcaseIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">
                    Pending Review
                  </p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1">
                    {
                      applications.filter((app) => app.status === "pending")
                        .length
                    }
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <EnvelopeIcon className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">
                    Accepted
                  </p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1">
                    {
                      applications.filter((app) => app.status === "accepted")
                        .length
                    }
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">
                    Rejected
                  </p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1">
                    {
                      applications.filter((app) => app.status === "rejected")
                        .length
                    }
                  </p>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <XMarkIcon className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple p-3 sm:p-4 md:p-6 mb-4 sm:mb-6">
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Search */}
              <div className="w-full">
                <div className="relative flex items-center">
                  <div className="absolute left-3 flex items-center pointer-events-none gap-2">
                    <Image
                      src="/images/logos/logo.png"
                      alt="Bytzon Logo"
                      width={18}
                      height={18}
                      className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                    />
                    <span className="h-4 w-px bg-gray-300"></span>
                    <MagnifyingGlassIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search by name, email, or position..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-16 pr-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200 text-sm"
                  />
                </div>
              </div>

              {/* Filters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4">
                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200 text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>

                {/* Position Filter */}
                <select
                  value={positionFilter}
                  onChange={(e) => setPositionFilter(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200 text-sm"
                >
                  <option value="all">All Positions</option>
                  {positions.map((position) => (
                    <option key={position} value={position}>
                      {position}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Applications - Responsive Layout */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md border border-softpurple overflow-hidden">
            {/* Desktop Table - Hidden on mobile */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-purple to-darkpurple">
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold">
                      <div className="flex items-center gap-2">
                        <UserIcon className="w-4 h-4" />
                        <span className="hidden lg:inline">Applicant</span>
                        <span className="lg:hidden">Name</span>
                      </div>
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold hidden lg:table-cell">
                      Position
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold hidden xl:table-cell">
                      Contact
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold hidden lg:table-cell">
                      Date
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold">
                      Status
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold hidden lg:table-cell">
                      Resume
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold hidden lg:table-cell">
                      Cover Letter
                    </th>
                    <th className="px-3 sm:px-4 py-3 text-left text-white font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((application, index) => (
                    <tr
                      key={application.id}
                      className={`hover:bg-pale-purple transition-colors duration-200 border-t ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="px-3 sm:px-4 py-3">
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 truncate">
                            {application.fullName}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {application.fatherName}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {getGenderBadge(application.gender)}
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-3 hidden lg:table-cell">
                        <span className="bg-softpurple text-purple px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium inline-block">
                          {application.position}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-3 hidden xl:table-cell">
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-1 text-gray-600 truncate">
                            <PhoneIcon className="w-3 h-3 flex-shrink-0" />
                            {application.phone}
                          </div>
                          <div className="flex items-center gap-1 text-gray-600 truncate">
                            <EnvelopeIcon className="w-3 h-3 flex-shrink-0" />
                            {application.email}
                          </div>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-gray-600 text-xs hidden lg:table-cell">
                        {new Date(application.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-3 sm:px-4 py-3">
                        {getStatusBadge(application.status)}
                      </td>
                      <td className="px-3 sm:px-4 py-3 hidden lg:table-cell">
                        <button
                          onClick={() => handleDownloadResume(application)}
                          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors duration-200 whitespace-nowrap"
                        >
                          <DocumentArrowDownIcon className="w-3 h-3 sm:w-4 sm:h-4 text-purple" />
                        </button>
                      </td>
                      <td className="px-3 sm:px-4 py-3 hidden lg:table-cell">
                        {application.coverLetter ? (
                          <button
                            onClick={() => openCoverLetterModal(application)}
                            className="flex items-center gap-1 bg-white border border-softpurple hover:bg-pale-purple text-purple px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors duration-200 whitespace-nowrap"
                          >
                            <DocumentTextIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span className="hidden sm:inline">View</span>
                          </button>
                        ) : (
                          <span className="text-xs text-gray-400 italic">
                            Not provided
                          </span>
                        )}
                      </td>
                      <td className="px-2 sm:px-4 py-3">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
                          <select
                            value={application.status}
                            onChange={(e) =>
                              handleStatusChange(
                                application.id,
                                e.target.value as Application["status"],
                                application.status
                              )
                            }
                            disabled={updatingId === application.id}
                            className="w-full sm:w-auto px-2 py-1 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200 disabled:opacity-60"
                          >
                            <option value="pending">Pending</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                          </select>
                          <button
                            onClick={() => handleDeleteApplication(application.id)}
                            disabled={deletingId === application.id}
                            className="flex items-center gap-1 bg-purple hover:bg-darkpurple text-white px-2 py-1 rounded text-xs sm:text-sm transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                          >
                            <TrashIcon className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="md:hidden">
              {filteredApplications.map((application) => (
                <div
                  key={application.id}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  <div
                    className="p-3 sm:p-4 hover:bg-pale-purple transition-colors duration-200 cursor-pointer"
                    onClick={() => toggleRowExpand(application.id)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <div className="font-semibold text-gray-900 text-sm truncate">
                            {application.fullName}
                          </div>
                          {getStatusBadge(application.status)}
                        </div>
                        <div className="text-xs text-gray-500 mb-1">
                          {application.position}
                        </div>
                        <div className="text-xs text-gray-600 truncate">
                          {application.email}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {expandedRow === application.id ? (
                          <ChevronUpIcon className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDownIcon className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                    {expandedRow === application.id && (
                      <div className="mt-4 pt-3 sm:pt-4 border-t border-gray-200 space-y-3">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <div className="text-gray-500 font-medium text-xs">
                              Father Name
                            </div>
                            <div className="text-gray-900 text-xs">
                              {application.fatherName}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500 font-medium text-xs">
                              Gender
                            </div>
                            <div className="text-xs">
                              {getGenderBadge(application.gender)}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500 font-medium text-xs">
                              Phone
                            </div>
                            <div className="text-gray-900 text-xs break-words">
                              {application.phone}
                            </div>
                          </div>
                          <div>
                            <div className="text-gray-500 font-medium text-xs">
                              Applied Date
                            </div>
                            <div className="text-gray-900 text-xs">
                              {new Date(
                                application.createdAt
                              ).toLocaleDateString()}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 pt-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadResume(application);
                            }}
                            className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded text-sm transition-colors duration-200 w-full"
                          >
                            <DocumentArrowDownIcon className="w-4 h-4 text-purple" />
                            <span>Download Resume</span>
                          </button>
                          {application.coverLetter ? (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                openCoverLetterModal(application);
                              }}
                              className="flex items-center justify-center gap-2 bg-white border border-softpurple text-purple hover:bg-pale-purple px-3 py-2 rounded text-sm transition-colors duration-200 w-full"
                            >
                              <DocumentTextIcon className="w-4 h-4" />
                              <span>View Cover Letter</span>
                            </button>
                          ) : (
                            <div className="text-center text-xs text-gray-400 italic">
                              No cover letter provided
                            </div>
                          )}

                          {application.status === "pending" && (
                            <div className="flex gap-2 w-full">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAcceptApplication(application.id);
                                }}
                                className="flex-1 flex items-center justify-center gap-2 bg-purple  text-white px-2 sm:px-3 py-2 rounded text-sm transition-all duration-200"
                              >
                                <CheckIcon className="w-4 h-4" />
                                <span>Accept</span>
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRejectApplication(application.id);
                                }}
                                className="flex-1 flex items-center justify-center gap-2 bg-purple text-white px-2 sm:px-3 py-2 rounded text-sm transition-all duration-200"
                              >
                                <XMarkIcon className="w-4 h-4" />
                                <span>Reject</span>
                              </button>
                            </div>
                          )}
                          {application.status !== "pending" && (
                            <div className="text-center py-2 text-xs text-darkpurple font-medium italic">
                              {application.status === "accepted"
                                ? "✓ Accepted"
                                : "✗ Rejected"}
                            </div>
                          )}
                          <div className="pt-2">
                            <label className="text-xs text-gray-500 block mb-1">
                              Edit status
                            </label>
                            <select
                              value={application.status}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => {
                                e.stopPropagation();
                                handleStatusChange(
                                  application.id,
                                  e.target.value as Application["status"],
                                  application.status
                                );
                              }}
                              disabled={updatingId === application.id}
                              className="w-full px-2 py-2 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200 disabled:opacity-60"
                            >
                              <option value="pending">Pending</option>
                              <option value="accepted">Accepted</option>
                              <option value="rejected">Rejected</option>
                            </select>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteApplication(application.id);
                            }}
                            disabled={deletingId === application.id}
                            className="w-full flex items-center justify-center gap-2 bg-purple hover:bg-darkpurple text-white px-3 py-2 rounded text-sm transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                          >
                            <TrashIcon className="w-4 h-4 text-darkpurple" />
                            <span>Delete Application</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {filteredApplications.length === 0 && (
              <div className="text-center py-8 sm:py-12 px-4">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <EnvelopeIcon className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" />
                </div>
                <h3 className="text-lg sm:text-2xl font-semibold text-gray-900 mb-1 sm:mb-2">
                  No Applications Found
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm">
                  {applications.length === 0
                    ? "Job applications will appear here once candidates start applying."
                    : "No applications match your current filters."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={cancelDeleteApplication}
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-softpurple p-4 sm:p-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Delete Application
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete this application? This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={cancelDeleteApplication}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDeleteApplication}
                  disabled={deletingId === deleteConfirmId}
                  className="px-4 py-2 bg-purple text-white rounded-lg hover:bg-darkpurple transition-colors text-sm disabled:opacity-60"
                >
                  {deletingId === deleteConfirmId ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {coverLetterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeCoverLetterModal}
          />
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-softpurple p-4 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">
                  Cover Letter
                </p>
                <h3 className="text-xl font-semibold text-gray-900">
                  {coverLetterModal.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {coverLetterModal.position}
                </p>
              </div>
              <button
                onClick={closeCoverLetterModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close cover letter dialog"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="mt-4 max-h-[60vh] overflow-y-auto border border-gray-100 rounded-xl bg-gray-50 p-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">
                {coverLetterModal.coverLetter || "No cover letter provided."}
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeCoverLetterModal}
                className="px-4 py-2 bg-purple text-white rounded-lg hover:bg-darkpurple transition-colors text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default JobApplicationsPage;
