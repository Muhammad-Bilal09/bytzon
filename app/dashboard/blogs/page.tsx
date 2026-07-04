"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowLeftIcon,
  CloudArrowUpIcon,
  PhotoIcon,
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  XMarkIcon,
  CheckIcon,
} from "@heroicons/react/24/outline";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className="h-64 bg-lightgrey rounded-lg animate-pulse"></div>
  ),
});

interface Article {
  id: string;
  time: string;
  heading: string;
  heading2: string;
  date: string;
  imgSrc: string;
  name: string;
  content: string;
  tags: string[];
}

export default function ArticlesDashboard() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "articles">("form");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; show: boolean }>({
    message: '',
    type: 'info',
    show: false
  });

  const [formData, setFormData] = useState({
    time: "5 min",
    heading: "",
    heading2: "",
    date: new Date().toISOString().split("T")[0],
    imgSrc: "",
    name: "Published on Startupon",
    content: "",
    tags: [] as string[],
  });
  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch("/api/articles");
      if (response.ok) {
        const data = await response.json();
        setArticles(data);
      } else {
        console.error("Failed to fetch articles");
      }
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContentChange = (content: string) => {
    setFormData((prev) => ({
      ...prev,
      content,
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        showToast("Please select an image file", 'error');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        showToast("Image size should be less than 5MB", 'error');
        return;
      }

      const uploadFormData = new FormData();
      uploadFormData.append("file", file);

      try {
        setIsUploadingImage(true);
        const response = await fetch("/api/articles/upload", {
          method: "POST",
          body: uploadFormData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          showToast(errorData.error || "Failed to upload image. Please try again.", 'error');
          return;
        }

        const data = await response.json();
        setImagePreview(data.url);
        setFormData((prev) => ({
          ...prev,
          imgSrc: data.url,
        }));
      } catch (error) {
        console.error("Error uploading image:", error);
        showToast("Error uploading image. Please try again.", 'error');
      } finally {
        setIsUploadingImage(false);
      }
    }
  };

  const triggerFileInput = () => {
    if (isUploadingImage) return;
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    setImagePreview("");
    setFormData((prev) => ({
      ...prev,
      imgSrc: "",
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.imgSrc) {
      showToast("Please upload a post image before publishing.", 'error');
      return;
    }

    if (isUploadingImage) {
      showToast("Please wait for the image upload to finish.", 'error');
      return;
    }

    setIsLoading(true);

    try {
      const articleData = {
        ...formData,
        date: new Date(formData.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };

      const url =
        isEditing && currentArticle
          ? `/api/articles/${currentArticle.id}`
          : "/api/articles";

      const method = isEditing && currentArticle ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(articleData),
      });

      if (response.ok) {
        // Refresh articles list
        await fetchArticles();

        // Reset form
        setFormData({
          time: "5 min",
          heading: "",
          heading2: "",
          date: new Date().toISOString().split("T")[0],
          imgSrc: "",
          name: "Published on Startupon",
          content: "",
          tags: [],
        });
        setTagInput("");
        setImagePreview("");
        setIsEditing(false);
        setCurrentArticle(null);

        // Switch to articles tab after successful submission
        setActiveTab("articles");
        showToast(isEditing ? "Post updated successfully!" : "Post published successfully!", 'success');
      } else {
        const errorData = await response.json();
        showToast(`Error: ${errorData.error}`, 'error');
      }
    } catch (error) {
      console.error("Error saving article:", error);
      showToast("Error saving post. Please try again.", 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (article: Article) => {
    setCurrentArticle(article);
    let dateValue = new Date().toISOString().split("T")[0];
    try {
      if (article.date) {
        const parsedDate = new Date(article.date);
        if (!isNaN(parsedDate.getTime())) {
          dateValue = parsedDate.toISOString().split("T")[0];
        }
      }
    } catch (e) {
      console.error("Date parsing error:", e);
    }

    setFormData({
      time: article.time || "5 min",
      heading: article.heading || "",
      heading2: article.heading2 || "",
      date: dateValue,
      imgSrc: article.imgSrc || "",
      name: article.name || "Published on Startupon",
      content: article.content || "",
      tags: Array.isArray(article.tags) ? article.tags : [],
    });
    setTagInput(Array.isArray(article.tags) ? article.tags.join(", ") : "");
    setImagePreview(article.imgSrc || "");
    setIsEditing(true);
    setActiveTab("form");
  };

  const handleDelete = (article: Article) => {
    setArticleToDelete(article);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!articleToDelete) return;

    try {
      setDeletingId(articleToDelete.id);
      setShowDeleteModal(false);
      const response = await fetch(`/api/articles/${articleToDelete.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Refresh articles list
        await fetchArticles();
        showToast("Post deleted successfully!", 'success');
      } else {
        const errorData = await response.json();
        showToast(`Error: ${errorData.error}`, 'error');
      }
    } catch (error) {
      console.error("Error deleting article:", error);
      showToast("Error deleting post. Please try again.", 'error');
    } finally {
      setDeletingId(null);
      setArticleToDelete(null);
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setArticleToDelete(null);
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type, show: true });
    setTimeout(() => {
      setToast({ message: '', type: 'info', show: false });
    }, 4000);
  };

  const handleCancel = () => {
    setFormData({
      time: "5 min",
      heading: "",
      heading2: "",
      date: new Date().toISOString().split("T")[0],
      imgSrc: "",
      name: "Published on Startupon",
      content: "",
      tags: [],
    });
    setTagInput("");
    setImagePreview("");
    setIsEditing(false);
    setCurrentArticle(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "link",
    "image",
  ];

  return (
    <div className="min-h-screen bg-lightgrey py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
                Blog{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-darkpurple">
                  Posts
                </span>
              </h1>{" "}
              <p className="text-grey mt-1">
                Create and manage your blog posts
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg shadow-sm border border-linegrey">
            <div className="w-2 h-2 bg-purple rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-darkgrey">
              {articles.length} {articles.length === 1 ? "Post" : "Posts"}
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm border border-linegrey p-2 mb-8">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab("form")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${activeTab === "form"
                ? "bg-purple text-white shadow-md hover:bg-darkpurple"
                : "text-grey hover:text-darkgrey hover:bg-pale-purple"
                }`}
            >
              {isEditing ? "Edit Post" : "Create Post"}
            </button>
            <button
              onClick={() => setActiveTab("articles")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${activeTab === "articles"
                ? "bg-purple text-white shadow-md hover:bg-darkpurple"
                : "text-grey hover:text-darkgrey hover:bg-pale-purple"
                }`}
            >
              View Posts ({articles.length})
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-2xl shadow-xl border border-linegrey p-6">
          {activeTab === "form" ? (
            /* Post Form */
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-navyblue">
                  {isEditing ? "Edit Post" : "Create New Post"}
                </h2>
                {isEditing && (
                  <button
                    onClick={handleCancel}
                    className="flex items-center gap-2 text-grey hover:text-darkgrey transition-colors"
                  >
                    <XMarkIcon className="w-5 h-5" />
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Image Upload Section */}
                <div>
                  <label className="block text-sm font-semibold text-darkgrey mb-3">
                    Post Image
                  </label>
                  <div className="space-y-4">
                    <div className="relative">
                      {imagePreview ? (
                        <div className="w-full h-48 rounded-xl overflow-hidden border-2 border-dashed border-softpurple bg-pale-purple">
                          <Image
                            src={imagePreview}
                            alt="Preview"
                            width={400}
                            height={200}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div
                          onClick={triggerFileInput}
                          className={`w-full h-48 rounded-xl border-2 border-dashed border-linegrey bg-lightgrey flex flex-col items-center justify-center cursor-pointer hover:border-purple hover:bg-softpurple transition-colors group ${isUploadingImage
                            ? "pointer-events-none opacity-70"
                            : ""
                            }`}
                        >
                          <CloudArrowUpIcon className="w-12 h-12 text-grey group-hover:text-purple mb-3" />
                          <p className="text-grey group-hover:text-purple font-medium">
                            Click to upload image
                          </p>
                          <p className="text-sm text-darkgrey mt-1">
                            PNG, JPG, WEBP up to 5MB
                          </p>
                        </div>
                      )}

                      {imagePreview && (
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full hover:bg-red-700 transition-colors"
                        >
                          <XMarkIcon className="w-4 h-4" />
                        </button>
                      )}

                      {isUploadingImage && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center text-white gap-2">
                          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <p className="text-sm font-medium">
                            Uploading image...
                          </p>
                        </div>
                      )}
                    </div>

                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-darkgrey mb-2">
                      <ClockIcon className="w-4 h-4" />
                      Read Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all bg-white"
                      required
                    >
                      <option value="1 min">1 min read</option>
                      <option value="3 min">3 min read</option>
                      <option value="5 min">5 min read</option>
                      <option value="10 min">10 min read</option>
                      <option value="15 min">15 min read</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-darkgrey mb-2">
                      <CalendarIcon className="w-4 h-4" />
                      Publish Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all bg-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-darkgrey mb-2">
                      Heading Line 1
                    </label>
                    <input
                      type="text"
                      name="heading"
                      value={formData.heading}
                      onChange={handleInputChange}
                      placeholder="Enter main heading..."
                      className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all placeholder-grey bg-white"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-darkgrey mb-2">
                      Heading Line 2
                    </label>
                    <input
                      type="text"
                      name="heading2"
                      value={formData.heading2}
                      onChange={handleInputChange}
                      placeholder="Enter secondary heading..."
                      className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all placeholder-grey bg-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkgrey mb-2">
                    Publisher Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Published on Startupon"
                    className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all placeholder-grey bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkgrey mb-2">
                    Tags (separate with commas)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={tagInput}
                    onChange={(e) => {
                      setTagInput(e.target.value);
                      const tagsArray = e.target.value.split(",").map(tag => tag.trim()).filter(tag => tag !== "");
                      setFormData(prev => ({ ...prev, tags: tagsArray }));
                    }}
                    placeholder="e.g. Technology, AI, Web Development"
                    className="w-full px-4 py-3 border border-linegrey rounded-xl focus:outline-none focus:ring-2 focus:ring-purple focus:border-transparent transition-all placeholder-grey bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-darkgrey mb-2">
                    Post Content
                  </label>
                  <div className="border border-linegrey rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-purple focus-within:border-transparent bg-white">
                    <ReactQuill
                      value={formData.content}
                      onChange={handleContentChange}
                      modules={modules}
                      formats={formats}
                      theme="snow"
                      className="h-64 [&_.ql-toolbar]:border-b [&_.ql-toolbar]:border-linegrey [&_.ql-container]:border-0"
                      placeholder="Write your post content here..."
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={isLoading || isUploadingImage}
                    className="flex items-center justify-center gap-2 bg-purple text-white px-8 py-3 rounded-xl hover:bg-darkpurple disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-1 font-semibold shadow-lg shadow-purple/25"
                  >
                    {isLoading || isUploadingImage ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {isUploadingImage ? "Uploading image..." : "Saving..."}
                      </>
                    ) : (
                      <>
                        <CheckIcon className="w-5 h-5" />
                        {isEditing ? "Update Post" : "Publish Post"}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Posts List in Card Style */
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-navyblue">Your Posts</h2>
                <div className="flex items-center gap-2 text-sm text-grey">
                  <EyeIcon className="w-4 h-4" />
                  {articles.length} published
                </div>
              </div>

              {articles.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-lightgrey rounded-full flex items-center justify-center">
                    <PhotoIcon className="w-10 h-10 text-grey" />
                  </div>
                  <h3 className="text-lg font-semibold text-darkgrey mb-2">
                    No posts yet
                  </h3>
                  <p className="text-grey mb-6">
                    Create your first post to get started
                  </p>
                  <button
                    onClick={() => setActiveTab("form")}
                    className="bg-purple text-white px-6 py-2 rounded-lg hover:bg-darkpurple transition-colors"
                  >
                    Create First Post
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className="bg-white group hover:shadow-2xl transition-all duration-300 px-4 pt-4 pb-6 my-6 shadow-lg rounded-3xl relative overflow-hidden border border-linegrey"
                    >
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Article Image */}
                        <div className="md:w-1/3">
                          <div className="relative overflow-hidden rounded-2xl">
                            <Image
                              src={article.imgSrc}
                              alt={article.heading}
                              width={400}
                              height={280}
                              className="w-full h-48 md:h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-4 left-4 bg-purple text-white py-2 px-4 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 hover:bg-darkpurple">
                              <ClockIcon className="w-4 h-4" />
                              {article.time} read
                            </div>
                          </div>
                        </div>

                        {/* Article Content */}
                        <div className="md:w-2/3 flex flex-col">
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-darkgrey mb-1">
                              {article.heading}
                            </h4>
                            <h4 className="text-xl font-bold text-darkgrey mb-4">
                              {article.heading2}
                            </h4>

                            {Array.isArray(article.tags) && article.tags.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-4">
                                {article.tags.map((tag, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-softpurple text-purple border border-softpurple"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="flex items-center justify-between text-sm text-grey border-t border-linegrey pt-4 mt-4">
                              <span className="flex items-center gap-1">
                                <CalendarIcon className="w-4 h-4" />
                                {article.date}
                              </span>
                              <span>{article.name}</span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-3 mt-4 pt-4 border-t border-linegrey">
                            <button
                              onClick={() => handleEdit(article)}
                              className="flex items-center gap-2 bg-purple text-white px-4 py-2 rounded-lg hover:bg-darkpurple transition-colors flex-1 justify-center"
                            >
                              <PencilIcon className="w-4 h-4" />
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(article)}
                              disabled={deletingId === article.id}
                              className="flex items-center gap-2 bg-white text-red-600 border border-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors flex-1 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                              {deletingId === article.id ? (
                                <>
                                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                  Deleting...
                                </>
                              ) : (
                                <>
                                  <TrashIcon className="w-4 h-4" />
                                  Delete
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && articleToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrashIcon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-darkgrey mb-2">Delete Post</h3>
              <p className="text-grey mb-6">
                Are you sure you want to delete {articleToDelete.heading}? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={cancelDelete}
                  className="flex-1 bg-gray-100 text-darkgrey py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={deletingId === articleToDelete.id}
                  className="flex-1 bg-white text-red-600 border border-red-600 py-3 px-4 rounded-lg hover:bg-red-50 transition-colors font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {deletingId === articleToDelete.id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Deleting...
                    </>
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 max-w-sm w-full ${toast.type === 'error' ? 'bg-red-500' : toast.type === 'success' ? 'bg-green-500' : 'bg-blue-500'} text-white px-4 py-3 rounded-lg shadow-lg transition-all duration-300`}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">{toast.message}</p>
            <button
              onClick={() => setToast({ ...toast, show: false })}
              className="ml-4 text-white hover:text-gray-200 transition-colors"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
