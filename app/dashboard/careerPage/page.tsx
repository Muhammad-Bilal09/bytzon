"use client";
import React, { useState, useEffect } from "react";
import { 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/outline";
import Btn from '@/app/components/atom/button';
import Card from '@/app/components/atom/card';
import flexible from '@/assets/flexible.jpeg';
import health from '@/assets/health.jpg';
import careergrowth from '@/assets/careergrowth.jpg';
import submit from '@/assets/apply.png';
import shortlisted from '@/assets/shortlisted.jpg';
import successful from '@/assets/successfull.jpeg';

interface Job {
  id: string;
  title: string;
  description: string;
  positions: string;
  type: string;
  location: string;
  tags: string[] | any;
}

function Page() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentJob, setCurrentJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    positions: "",
    type: "",
    location: "",
    tags: [] as string[]
  });

  // Fetch jobs from API
  const fetchJobs = async () => {
    try {
      const response = await fetch('/api/jobs');
      if (response.ok) {
        const data = await response.json();
        setJobs(data);
      } else {
        console.error('Failed to fetch jobs');
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const openJobModal = (job?: Job) => {
    if (job) {
      // Edit mode
      setCurrentJob(job);
      setIsEditMode(true);
      setFormData({
        title: job.title,
        description: job.description,
        positions: job.positions,
        type: job.type,
        location: job.location,
        tags: Array.isArray(job.tags) ? job.tags : []
      });
    } else {
      // Add mode
      setCurrentJob(null);
      setIsEditMode(false);
      setFormData({
        title: "",
        description: "",
        positions: "",
        type: "",
        location: "",
        tags: []
      });
    }
    setIsJobModalOpen(true);
  };

  const closeJobModal = () => {
    setIsJobModalOpen(false);
    setCurrentJob(null);
    setIsEditMode(false);
    setFormData({
      title: "",
      description: "",
      positions: "",
      type: "",
      location: "",
      tags: []
    });
  };

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = isEditMode && currentJob ? `/api/jobs/${currentJob.id}` : '/api/jobs';
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          tags: formData.tags.filter(tag => tag.trim() !== '')
        }),
      });

      if (response.ok) {
        await fetchJobs();
        closeJobModal();
        alert(isEditMode ? 'Job updated successfully!' : 'Job added successfully!');
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.error}`);
      }
    } catch (error) {
      console.error('Error saving job:', error);
      alert('Error saving job. Please try again.');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    if (confirm('Are you sure you want to delete this job?')) {
      try {
        const response = await fetch(`/api/jobs/${jobId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          await fetchJobs();
          alert('Job deleted successfully!');
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error}`);
        }
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('Error deleting job. Please try again.');
      }
    }
  };

  // Helper function to safely render tags
  const renderTags = (tags: string[] | any) => {
    if (!tags) return null;
    
    if (Array.isArray(tags)) {
      return tags.map((tag, index) => (
        <span 
          key={index}
          className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
        >
          {tag}
        </span>
      ));
    }
    
    // If tags is a string, try to parse it
    try {
      const parsedTags = typeof tags === 'string' ? JSON.parse(tags) : tags;
      if (Array.isArray(parsedTags)) {
        return parsedTags.map((tag, index) => (
          <span 
            key={index}
            className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </span>
        ));
      }
    } catch (error) {
      console.error('Error parsing tags:', error);
    }
    
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-lightgrey flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple mx-auto"></div>
          <p className="text-purple mt-4 text-lg">Loading jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      <section id="jobs" className="py-16 px-4 sm:px-6 lg:px-8 bg-lightgrey">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12">
            <div className="text-center sm:text-left mb-6 sm:mb-0">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Active Job
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-darkpurple"> Listings</span>
              </h2>
            </div>
            <button
              onClick={() => openJobModal()}
              className="flex items-center gap-3 bg-gradient-to-r from-purple to-darkpurple text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <PlusIcon className="w-5 h-5" />
              Add New Job
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl shadow-lg border border-softpurple hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="p-6 flex flex-col h-full">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-gradient-to-r from-purple to-darkpurple text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {job.type}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openJobModal(job)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Edit job"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteJob(job.id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete job"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple transition-colors duration-300">
                      {job.title}
                    </h3>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-purple-600 font-semibold text-lg">
                        {job.positions}
                      </span>
                      <span className="text-gray-600 font-medium">
                        {job.location}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {job.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {renderTags(job.tags)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {jobs.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <BriefcaseIcon className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs available</h3>
              <p className="text-gray-500 mb-6">Add your first job to get started</p>
              <button
                onClick={() => openJobModal()}
                className="bg-purple text-white px-6 py-2 rounded-lg hover:bg-darkpurple transition-colors"
              >
                Add First Job
              </button>
            </div>
          )}
        </div>
      </section>
      {isJobModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl transform animate-slideUp max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <BriefcaseIcon className="w-6 h-6 text-purple" />
                <h3 className="text-2xl font-bold text-gray-900">
                  {isEditMode ? 'Edit Job' : 'Add New Job'}
                </h3>
              </div>
              <p className="text-gray-600 mt-1">
                {isEditMode ? 'Update job listing' : 'Create a new job listing'}
              </p>
            </div>
            
            <form onSubmit={handleSubmitJob} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                  <input 
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                    placeholder="e.g., Frontend Developer"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Positions</label>
                    <input 
                      type="text" 
                      value={formData.positions}
                      onChange={(e) => setFormData(prev => ({ ...prev, positions: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                      placeholder="e.g., 2 Positions"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="Internship">Internship</option>
                      <option value="Training">Training</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Contract">Contract</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input 
                    type="text" 
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                    placeholder="e.g., Lahore"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea 
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                    placeholder="Describe the job role and requirements..."
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma separated)</label>
                  <input 
                    type="text" 
                    value={formData.tags.join(', ')}
                    onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value.split(',').map(tag => tag.trim()) }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple focus:border-transparent transition-all duration-200"
                    placeholder="e.g., React, Node.js, MongoDB"
                    required
                  />
                </div>
              </div>
            </form>
            
            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={closeJobModal}
                className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <XMarkIcon className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleSubmitJob}
                className="flex-1 bg-gradient-to-r from-purple to-darkpurple text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2"
              >
                <BriefcaseIcon className="w-4 h-4" />
                {isEditMode ? 'Update Job' : 'Add Job'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Page;