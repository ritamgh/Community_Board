import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getPostById, deletePost } from "../services/postsService";
import { supabase } from "../services/supabase";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadPost();
  }, [id]);

  useEffect(() => {
    if (user) {
      markNotificationAsRead();
    }
  }, [id, user]);

  const markNotificationAsRead = async () => {
    if (!user) return;

    // Check if user came from a notification (URL query parameter)
    const urlParams = new URLSearchParams(window.location.search);
    const notificationId = urlParams.get("notification_id");

    if (notificationId) {
      console.log(`Marking notification ${notificationId} as read...`);
      // Mark the notification as read
      const { error } = await supabase
        .from("notifications")
        .update({ read: true })
        .eq("id", notificationId)
        .eq("user_id", user.id); // Security check

      if (error) {
        console.error("Error marking notification as read:", error);
      } else {
        console.log("✅ Notification marked as read successfully");
      }
    }
  };

  const loadPost = async () => {
    const { data, error } = await getPostById(id);
    if (error) {
      console.error("Error loading post:", error);
      navigate("/");
    } else {
      setPost(data);
      // Load author profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user_id)
        .single();
      setProfile(profileData);
    }
    setLoading(false);
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete this post? This will also delete all associated notifications."
      )
    ) {
      return;
    }

    setDeleting(true);
    const { error } = await deletePost(id);
    if (error) {
      console.error("Error deleting post:", error);
      alert(`Failed to delete post: ${error.message || "Unknown error"}`);
      setDeleting(false);
    } else {
      console.log("✅ Post deleted successfully");
      navigate("/profile");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  const isOwner = user && user.id === post.user_id;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="text-emerald-700 hover:text-emerald-800 mb-6 inline-flex items-center gap-2 font-bold group transition-all"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to all posts
        </Link>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-gray-200 animate-fade-in">
          {/* Header */}
          <div className="flex flex-wrap justify-between items-start mb-8 gap-4">
            <div className="flex gap-3 flex-wrap">
              <span
                className={`text-sm font-bold px-4 py-2 rounded-full shadow-md ${
                  post.category === "Tools"
                    ? "bg-blue-600 text-white"
                    : post.category === "Skills"
                    ? "bg-green-600 text-white"
                    : post.category === "Services"
                    ? "bg-purple-600 text-white"
                    : post.category === "Equipment"
                    ? "bg-amber-600 text-white"
                    : post.category === "Knowledge"
                    ? "bg-pink-600 text-white"
                    : "bg-gray-600 text-white"
                }`}
              >
                {post.category}
              </span>
              <span
                className={`text-sm font-bold px-4 py-2 rounded-full shadow-md ${
                  post.type === "offer"
                    ? "bg-linear-to-r from-blue-600 to-blue-500 text-white"
                    : "bg-linear-to-r from-purple-600 to-purple-500 text-white"
                }`}
              >
                {post.type === "offer" ? "🎁 Offering" : "🔍 Looking For"}
              </span>
            </div>

            {isOwner && (
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="bg-red-500 text-white hover:bg-red-600 px-5 py-2 rounded-lg font-bold transition-colors shadow-md"
              >
                {deleting ? "Deleting..." : "🗑️ Delete"}
              </button>
            )}
          </div>

          {/* Content */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 text-gray-700 mb-8 pb-6 border-b-2 border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                {profile?.display_name?.charAt(0).toUpperCase() || "A"}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-lg">
                  {profile?.display_name || "Anonymous"}
                </p>
                <p className="text-sm flex items-center gap-1 text-gray-600">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {new Date(post.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-800 text-xl leading-relaxed whitespace-pre-wrap font-medium">
              {post.description}
            </p>
          </div>

          {/* Contact Info */}
          {post.contact_info && (
            <div className="bg-linear-to-r from-emerald-50 to-green-50 border-l-4 border-emerald-600 p-6 rounded-xl shadow-md">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-emerald-700 shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">
                    Contact Information
                  </h3>
                  <p className="text-gray-800 font-semibold text-lg">
                    {post.contact_info}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
