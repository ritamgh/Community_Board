import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { getPostsByUser } from "../services/postsService";
import { supabase } from "../services/supabase";
import PostCard from "../components/PostCard";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditingName, setIsEditingName] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadProfile();
    loadPosts();
  }, [user]);

  const loadProfile = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Error loading profile:", error);
      return;
    }

    // If profile doesn't exist, create it
    if (!data) {
      console.log("Profile not found, creating one...");
      const { data: newProfile, error: createError } = await supabase
        .from("profiles")
        .insert([
          {
            id: user.id,
            email: user.email,
            display_name: user.email?.split("@")[0] || "User",
          },
        ])
        .select()
        .single();

      if (createError) {
        console.error("Error creating profile:", createError);
      } else {
        setProfile(newProfile);
      }
    } else {
      setProfile(data);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    const { data, error } = await getPostsByUser(user.id);
    if (error) {
      console.error("Error loading posts:", error);
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const handleUpdateName = async () => {
    if (!newDisplayName.trim()) return;

    const { error } = await supabase
      .from("profiles")
      .update({ display_name: newDisplayName })
      .eq("id", user.id);

    if (error) {
      console.error("Error updating name:", error);
      alert("Failed to update name");
    } else {
      setProfile({ ...profile, display_name: newDisplayName });
      setIsEditingName(false);
      setNewDisplayName("");
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-white">
                {profile?.display_name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div>
                {isEditingName ? (
                  <div className="flex items-center gap-2 mb-2">
                    <input
                      type="text"
                      value={newDisplayName}
                      onChange={(e) => setNewDisplayName(e.target.value)}
                      placeholder={profile?.display_name || "Enter your name"}
                      className="px-4 py-2 border-2 border-emerald-500 rounded-lg text-lg font-bold focus:ring-2 focus:ring-emerald-600"
                    />
                    <button
                      onClick={handleUpdateName}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setIsEditingName(false);
                        setNewDisplayName("");
                      }}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg font-bold hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-4xl font-bold text-gray-900">
                      {profile?.display_name || "User"}
                    </h1>
                    <button
                      onClick={() => {
                        setIsEditingName(true);
                        setNewDisplayName(profile?.display_name || "");
                      }}
                      className="text-emerald-600 hover:text-emerald-700 p-2"
                      title="Edit name"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                        />
                      </svg>
                    </button>
                  </div>
                )}
                <p className="text-gray-700 flex items-center gap-2 text-lg font-medium">
                  <svg
                    className="w-5 h-5 text-emerald-600"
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
                  {profile?.email}
                </p>
              </div>
            </div>
            <Link
              to="/post/new"
              className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-300 font-bold flex items-center gap-2 justify-center whitespace-nowrap text-lg shadow-lg"
            >
              <span className="text-2xl">+</span>
              <span>Create New Post</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl shadow-lg border-2 border-emerald-600">
              <div className="text-5xl font-bold text-white">
                {posts.length}
              </div>
              <div className="text-emerald-50 font-bold mt-2 text-lg">
                Total Posts
              </div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg border-2 border-blue-600">
              <div className="text-5xl font-bold text-white">
                {posts.filter((p) => p.type === "offer").length}
              </div>
              <div className="text-blue-50 font-bold mt-2 text-lg">Offers</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg border-2 border-purple-600">
              <div className="text-5xl font-bold text-white">
                {posts.filter((p) => p.type === "request").length}
              </div>
              <div className="text-purple-50 font-bold mt-2 text-lg">
                Requests
              </div>
            </div>
          </div>
        </div>

        {/* User's Posts */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <span>Your Posts</span>
            <span className="text-lg font-normal text-gray-500">
              ({posts.length})
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
            <p className="mt-6 text-gray-600 text-lg font-medium">
              Loading your posts...
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center border border-gray-200 animate-fade-in">
            <div className="text-6xl mb-6">📝</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              No posts yet
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              You haven't created any posts yet. Start sharing with your
              community!
            </p>
            <Link
              to="/post/new"
              className="inline-block bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-3 rounded-full hover:shadow-glow transition-all duration-300 font-semibold"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
