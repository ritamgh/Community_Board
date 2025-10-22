import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllPosts, searchPosts } from "../services/postsService";
import PostCard from "../components/PostCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, offer, request

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    const { data, error } = await getAllPosts();
    if (error) {
      console.error("Error loading posts:", error);
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      loadPosts();
      return;
    }

    setLoading(true);
    const { data, error } = await searchPosts(query);
    if (error) {
      console.error("Error searching posts:", error);
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const filteredPosts =
    filter === "all" ? posts : posts.filter((post) => post.type === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 text-white py-20 overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 animate-fade-in text-white">
              🌱 Community Board
            </h1>
            <p className="text-xl md:text-2xl mb-2 text-white animate-slide-up font-bold">
              Share Skills • Lend Items • Build Community
            </p>
            <p className="text-emerald-50 text-lg font-semibold">
              Supporting UN SDG #11: Sustainable Cities and Communities
            </p>
          </div>
          <div className="animate-slide-up">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg p-2 inline-flex gap-2 border-2 border-gray-300">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
              filter === "all"
                ? "bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-md"
                : "text-gray-700 hover:bg-emerald-50"
            }`}
          >
            All Posts
          </button>
          <button
            onClick={() => setFilter("offer")}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
              filter === "offer"
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md"
                : "text-gray-700 hover:bg-blue-50"
            }`}
          >
            <span>🎁</span> Offers
          </button>
          <button
            onClick={() => setFilter("request")}
            className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
              filter === "request"
                ? "bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-md"
                : "text-gray-700 hover:bg-purple-50"
            }`}
          >
            <span>🔍</span> Requests
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pb-16">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600"></div>
            <p className="mt-6 text-gray-600 text-lg font-medium">
              Loading amazing posts...
            </p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">📭</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              No posts found
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              Be the first to share something with your community!
            </p>
            <Link
              to="/post/new"
              className="inline-block bg-gradient-to-r from-primary-600 to-primary-500 text-white px-8 py-3 rounded-full hover:shadow-glow transition-all duration-300 font-semibold"
            >
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
