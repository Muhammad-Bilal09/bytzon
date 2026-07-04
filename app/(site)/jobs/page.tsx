"use client";

import Image from "next/image";
import Btn from "@/app/components/atom/button";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DocumentArrowDownIcon, CloudArrowUpIcon } from "@heroicons/react/24/outline";
import JsonLd from '@/components/JsonLd';

type Job = {
  id: string;
  title: string;
  description: string;
  type: string;
  location: string;
  positions: string;
};

const defaultFormState = {
  fullName: "",
  fatherName: "",
  gender: "Male",
  phone: "",
  email: "",
  position: "",
  resume: "",
  coverLetter: "",
};

function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const jobId = searchParams.get("jobId");
  const jobTitleFromQuery = searchParams.get("title");

  const [job, setJob] = useState<Job | null>(null);
  const [loadingJob, setLoadingJob] = useState<boolean>(!!jobId);
  const [formData, setFormData] = useState(defaultFormState);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (jobId) {
      setLoadingJob(true);
      fetch(`/api/jobs/${jobId}`)
        .then(async (res) => {
          if (!res.ok) throw new Error("Failed to fetch job");
          return res.json();
        })
        .then((data: Job) => {
          setJob(data);
          setFormData((prev) => ({
            ...prev,
            position: data.title,
          }));
        })
        .catch(() => {
          setMessage({
            type: "error",
            text: "Unable to load job details. You can still submit a general application.",
          });
        })
        .finally(() => setLoadingJob(false));
    } else if (jobTitleFromQuery) {
      setFormData((prev) => ({
        ...prev,
        position: jobTitleFromQuery,
      }));
    }
  }, [jobId, jobTitleFromQuery]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      const allowedExtensions = ['.pdf', '.doc', '.docx', '.txt'];
      const fileExtension = file.name.toLowerCase().slice((file.name.lastIndexOf(".") - 1 >>> 0) + 2);

      if (!allowedTypes.includes(file.type) && !allowedExtensions.includes('.' + fileExtension)) {
        setMessage({
          type: "error",
          text: "Please upload a valid resume file (PDF, DOC, DOCX, TXT)."
        });
        e.target.value = '';
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setMessage({
          type: "error",
          text: "File size must be less than 5MB."
        });
        e.target.value = '';
        return;
      }

      setResumeFile(file);
      setMessage(null);
    }
  };

  const uploadResume = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/jobs/upload-resume', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to upload resume');
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resumeFile) {
      setMessage({
        type: "error",
        text: "Please upload your resume file."
      });
      return;
    }

    if (!formData.fullName || !formData.fatherName || !formData.phone || !formData.email || !formData.position) {
      setMessage({
        type: "error",
        text: "Please fill in all required fields."
      });
      return;
    }
    const phoneRegex = /^03[0-9]{9}$/;
    if (!phoneRegex.test(formData.phone)) {
      setMessage({
        type: "error",
        text: "Please enter a valid phone number (03XXXXXXXXX)."
      });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setMessage({
        type: "error",
        text: "Please enter a valid email address."
      });
      return;
    }

    setIsSubmitting(true);
    setIsUploading(true);
    setMessage(null);

    try {
      const resumeUrl = await uploadResume(resumeFile);

      const payload = {
        fullName: formData.fullName,
        fatherName: formData.fatherName,
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        position: formData.position,
        resume: resumeUrl,
        coverLetter: formData.coverLetter,
        jobId: job?.id ?? jobId ?? null,
      };

      setIsUploading(false);

      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit application.");
      }

      setMessage({
        type: "success",
        text: "Application submitted successfully! Our team will review it shortly.",
      });

      setFormData({
        ...defaultFormState,
        position: job?.title || "",
      });
      setResumeFile(null);
      const fileInput = document.getElementById('resume') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      setTimeout(() => {
        router.push("/career");
      }, 2000);
    } catch (error: any) {
      console.error("Submission error:", error);
      setMessage({
        type: "error",
        text: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
      setIsUploading(false);
    }
  };

  const jobSummary = useMemo(() => {
    if (!job && !jobTitleFromQuery) return null;
    const title = job?.title || jobTitleFromQuery || "General Application";
    return (
      <div className="rounded-xl border border-purple/20 bg-purple/5 p-4 text-sm text-darkgrey mb-6">
        <p className="text-xs font-semibold tracking-[0.4em] text-grey uppercase mb-2">
          Position
        </p>
        <h4 className="text-xl font-bold text-navyblue">{title}</h4>
        {job && (
          <div className="mt-3 text-sm space-y-1">
            <p>
              <span className="font-semibold text-darkgrey">Type:</span> {job.type}
            </p>
            <p>
              <span className="font-semibold text-darkgrey">Location:</span> {job.location}
            </p>
            <p>
              <span className="font-semibold text-darkgrey">Openings:</span> {job.positions}
            </p>
          </div>
        )}
        {!job && (
          <p className="mt-3 text-sm text-grey">
            You&apos;re submitting a general application. Select or type your desired position below.
          </p>
        )}
      </div>
    );
  }, [job, jobTitleFromQuery]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Apply for Jobs - GenSols Technologies",
    "description": "Submit your application to GenSols. Apply for open roles or send a general application to join our software development team.",
    "url": "https://www.gensols.org/jobs",
    "publisher": {
      "@type": "Organization",
      "name": "Gensols Technologies LLC",
      "url": "https://www.gensols.org"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple/10 py-8">
      <JsonLd data={jsonLd} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Join Our <span className="text-purple">Team</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Start your journey with GenSols Technologies LLC. We are looking for passionate individuals
            ready to make an impact.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="bg-gradient-to-br from-blue via-brightpurple to-purple text-white p-8 lg:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex flex-col h-full relative z-10">
                <div className="mb-8">
                  <h2 className="text-3xl font-extrabold mb-4">Why Join Bytzon?</h2>
                  <div className="w-16 h-1 bg-white/30 rounded-full mb-6"></div>
                </div>

                <div className="mb-8 flex-1 flex items-center justify-center py-6">
                  {/* Floating Career Tech SVG */}
                  <svg className="w-48 h-48 animate-float text-white" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="rocket-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#E0E7FF" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="2" strokeDasharray="6, 6" opacity="0.3" />
                    <circle cx="100" cy="100" r="50" fill="white" fillOpacity="0.05" stroke="white" strokeWidth="1" opacity="0.4" />
                    
                    {/* Floating rocket vector */}
                    <path d="M100,45 L122,90 L112,90 L112,120 L88,120 L88,90 L78,90 Z" fill="url(#rocket-grad)" />
                    <path d="M88,120 L73,135 L78,120 Z" fill="url(#rocket-grad)" />
                    <path d="M112,120 L127,135 L122,120 Z" fill="url(#rocket-grad)" />
                    
                    {/* Stars */}
                    <circle cx="60" cy="70" r="3" fill="white" className="animate-pulse" />
                    <circle cx="140" cy="80" r="2" fill="white" />
                    <circle cx="80" cy="140" r="3" fill="white" />
                    <circle cx="130" cy="130" r="2" fill="white" className="animate-pulse" />
                  </svg>
                </div>

                <div className="space-y-4">
                  {[
                    "Innovative projects with cutting-edge technologies",
                    "Collaborative and inclusive work environment",
                    "Continuous learning and professional growth",
                    "Competitive compensation and benefits",
                  ].map((item) => (
                    <div key={item} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1 border border-white/10">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <p className="text-white/90 text-sm leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/25">
                  <p className="text-white/80 text-xs leading-relaxed">
                    Bytzon is a leading software company dedicated to delivering
                    innovative solutions in web and mobile app development. Join our team and grow
                    with us in a dynamic, forward-thinking environment.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Apply for Position</h2>
                <p className="text-gray-600">
                  Fill out the form below and we will get back to you soon.
                </p>
                <div className="w-20 h-1 bg-purple rounded-full mt-4"></div>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                {jobSummary}
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="fatherName"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Father&apos;s Name *
                      </label>
                      <input
                        type="text"
                        id="fatherName"
                        name="fatherName"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        placeholder="Enter your father's name"
                        value={formData.fatherName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label
                        htmlFor="gender"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Gender *
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="position"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Position *
                      </label>
                      <input
                        disabled={!!job}
                        type="text"
                        id="position"
                        name="position"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        placeholder="Frontend Developer"
                        value={formData.position}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        placeholder="03XXXXXXXXX"
                        pattern="[0-9]{11}"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1">Format: 03XXXXXXXXX</p>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-4 pb-2 border-b border-gray-200">
                    Resume & Documents
                  </h3>

                  <div>
                    <label
                      htmlFor="resume"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Upload Resume *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple transition-colors duration-200">
                      <input
                        type="file"
                        id="resume"
                        name="resume"
                        accept=".pdf,.doc,.docx,.txt"
                        className="hidden"
                        onChange={handleFileChange}
                        required
                      />
                      <label htmlFor="resume" className="cursor-pointer">
                        <CloudArrowUpIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-sm text-gray-600 mb-1">
                          Click to upload your resume
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF, DOC, DOCX, TXT (Max 5MB)
                        </p>
                      </label>
                    </div>

                    {resumeFile && (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <div className="flex items-center gap-3">
                          <DocumentArrowDownIcon className="w-5 h-5 text-green-600" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-green-800">{resumeFile.name}</p>
                            <p className="text-xs text-green-600">
                              {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="coverLetter"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Cover Letter (Optional)
                    </label>
                    <textarea
                      id="coverLetter"
                      name="coverLetter"
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple focus:border-purple transition duration-200"
                      placeholder="Tell us why you're interested in this position and what makes you a great candidate..."
                      value={formData.coverLetter}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting || isUploading}
                    className="w-full bg-gradient-to-r from-purple to-darkpurple text-white border-2 border-purple hover:from-white hover:to-white hover:text-purple text-lg py-4 rounded-lg font-semibold transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                  >
                    {(isSubmitting || isUploading) && (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    )}
                    {isUploading ? "Uploading Resume..." : isSubmitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Help With Your Application?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our HR team is here to assist you. Feel free to reach out if you have any questions
              about the application process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Btn
                label="Contact HR"
                link="/contact"
                backgroundClass="bg-transparent text-center text-purple border-2 border-purple hover:bg-purple hover:text-white transition-all duration-300"
              />
              <Btn
                label="View Other Positions"
                link="/career"
                backgroundClass="bg-transparent text-center text-purple border-2 border-purple hover:bg-purple hover:text-white transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
