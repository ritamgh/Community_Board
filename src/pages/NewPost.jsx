import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { createPost } from "../services/postsService";
import { findMatches } from "../services/matchNotifierAgent";
import PostForm from "../components/PostForm";

export default function NewPost() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");

    const postData = {
      ...formData,
      user_id: user.id,
    };

    const { data, error: createError } = await createPost(postData);

    if (createError) {
      setError(createError.message);
      setLoading(false);
      return;
    }

    // Trigger MatchNotifier agent
    if (data) {
      console.log("Post created, triggering MatchNotifier...");
      findMatches(data).catch((err) => {
        console.error("MatchNotifier error:", err);
        // Don't block the user flow if matching fails
      });
    }

    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border-2 border-gray-200 animate-fade-in">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">✨</div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
              Create a New Post
            </h2>
            <p className="text-gray-700 text-lg font-medium">
              Share what you can offer or let others know what you're looking
              for
            </p>
          </div>

          {error && (
            <div className="mb-6 bg-red-100 border-2 border-red-400 text-red-800 px-4 py-3 rounded-lg animate-slide-up font-semibold">
              <p className="font-bold">{error}</p>
            </div>
          )}

          <PostForm onSubmit={handleSubmit} isLoading={loading} />
        </div>
      </div>
    </div>
  );
}
