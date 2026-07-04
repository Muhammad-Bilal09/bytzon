"use client";
import {
  CurrencyDollarIcon,
  FolderIcon,
  ClockIcon,
  UserGroupIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from "@heroicons/react/24/outline";

export default function Dashboard() {
  // Mock data for demonstration
  const statsData = [
    {
      title: "Total Revenue",
      value: "$45,231",
      change: "+20%",
      trend: "up",
      description: "from last month",
      icon: CurrencyDollarIcon,
      color: "text-purple",
      bgColor: "bg-softpurple"
    },
    {
      title: "Projects",
      value: "12",
      change: "-10%",
      trend: "down",
      description: "from last month",
      icon: FolderIcon,
      color: "text-darkpurple",
      bgColor: "bg-pale-purple"
    },
    {
      title: "Time Spent",
      value: "1,234 Hrs",
      change: "+8%",
      trend: "up",
      description: "from last month",
      icon: ClockIcon,
      color: "text-brightpurple",
      bgColor: "bg-softpurple"
    },
    {
      title: "Resources",
      value: "24",
      change: "+2%",
      trend: "up",
      description: "from last month",
      icon: UserGroupIcon,
      color: "text-purple",
      bgColor: "bg-pale-purple"
    }
  ];

  const projects = [
    {
      id: 1,
      title: "E-commerce Website",
      owner: "John Smith",
      date: "2024-01-15",
      status: "In Progress",
      progress: "75"
    },
    {
      id: 2,
      title: "Mobile App Development",
      owner: "Sarah Johnson",
      date: "2024-02-01",
      status: "Completed",
      progress: "100"
    },
    {
      id: 3,
      title: "Dashboard UI Design",
      owner: "Mike Chen",
      date: "2024-01-20",
      status: "Delayed",
      progress: "45"
    },
    {
      id: 4,
      title: "API Integration",
      owner: "Emily Davis",
      date: "2024-01-25",
      status: "In Progress",
      progress: "60"
    },
    {
      id: 5,
      title: "Database Optimization",
      owner: "Alex Rodriguez",
      date: "2024-01-30",
      status: "In Progress",
      progress: "30"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm">Welcome back! Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-150 p-6 hover:shadow-xl hover:shadow-purple/5 hover:border-purple/20 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${
                index % 4 === 0 
                  ? "bg-blue/5 text-blue border border-blue/10" 
                  : index % 4 === 1 
                  ? "bg-purple/5 text-purple border border-purple/10" 
                  : index % 4 === 2
                  ? "bg-indigo-50 text-indigo-600 border border-indigo-100"
                  : "bg-teal-50 text-teal-600 border border-teal-100"
              }`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-semibold ${
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {stat.trend === "up" ? (
                  <ArrowTrendingUpIcon className="w-4 h-4" />
                ) : (
                  <ArrowTrendingDownIcon className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <h3 className="text-2xl font-black text-gray-950 mb-1">{stat.value}</h3>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">{stat.title}</p>
            <p className="text-gray-400 text-[11px]">{stat.description}</p>
          </div>
        ))}
      </div>

      {/* Project Summary */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-150 overflow-hidden mb-8">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-gray-950 flex items-center gap-2">
                <FolderIcon className="w-5 h-5 text-blue" />
                Project Summary
              </h2>
              <p className="text-gray-500 text-xs">Overview of all active projects</p>
            </div>
            <button className="bg-gradient-to-r from-blue to-purple text-white px-4 py-2 rounded-xl text-xs font-bold hover:shadow-lg transition-all duration-200">
              View All
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Project Name</th>
                  <th className="p-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Project Manager</th>
                  <th className="p-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Due Date</th>
                  <th className="p-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="p-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-150">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-2 h-2 bg-blue rounded-full"></div>
                        <span className="font-bold text-gray-950 text-sm">{project.title}</span>
                      </div>
                    </td>
                    <td className="p-4 text-gray-500 text-sm">{project.owner}</td>
                    <td className="p-4 text-gray-500 text-sm">
                      {new Date(project.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        project.status === "Completed"
                          ? "bg-green-50 text-green-700 border border-green-100"
                          : project.status === "Delayed"
                          ? "bg-red-50 text-red-700 border border-red-100"
                          : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-500 ${
                              parseInt(project.progress) >= 70 
                                ? "bg-green-500" 
                                : parseInt(project.progress) >= 40 
                                ? "bg-yellow-500" 
                                : "bg-red-500"
                            }`}
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold text-gray-700 min-w-10">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue to-brightpurple text-white rounded-3xl p-6 text-center hover:shadow-xl hover:shadow-purple/5 transition-all duration-300">
          <UserGroupIcon className="w-7 h-7 text-white mx-auto mb-3" />
          <h3 className="text-sm font-bold opacity-90 mb-2">Active Projects</h3>
          <p className="text-3xl font-black">8</p>
        </div>
        <div className="bg-gradient-to-br from-brightpurple to-purple text-white rounded-3xl p-6 text-center hover:shadow-xl hover:shadow-purple/5 transition-all duration-300">
          <FolderIcon className="w-7 h-7 text-white mx-auto mb-3" />
          <h3 className="text-sm font-bold opacity-90 mb-2">Team Members</h3>
          <p className="text-3xl font-black">24</p>
        </div>
        <div className="bg-gradient-to-br from-purple to-indigo-600 text-white rounded-3xl p-6 text-center hover:shadow-xl hover:shadow-purple/5 transition-all duration-300">
          <ClockIcon className="w-7 h-7 text-white mx-auto mb-3" />
          <h3 className="text-sm font-bold opacity-90 mb-2">Completion Rate</h3>
          <p className="text-3xl font-black">85%</p>
        </div>
      </div>
    </div>
  );
}