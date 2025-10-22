import { Link } from "react-router-dom";

const categoryColors = {
  Tools: "bg-blue-600 text-white",
  Skills: "bg-green-600 text-white",
  Services: "bg-purple-600 text-white",
  Equipment: "bg-amber-600 text-white",
  Knowledge: "bg-pink-600 text-white",
  Other: "bg-gray-600 text-white",
};

export default function PostCard({ post }) {
  const categoryColor =
    categoryColors[post.category] || categoryColors["Other"];
  const typeColor =
    post.type === "offer"
      ? "bg-gradient-to-br from-blue-50 to-white border-blue-400 hover:border-blue-600 hover:shadow-xl shadow-md"
      : "bg-gradient-to-br from-purple-50 to-white border-purple-400 hover:border-purple-600 hover:shadow-xl shadow-md";
  const typeLabel = post.type === "offer" ? "Offering" : "Looking For";
  const typeIcon = post.type === "offer" ? "🎁" : "🔍";

  return (
    <Link to={`/post/${post.id}`} className="group">
      <div
        className={`${typeColor} border-2 rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 cursor-pointer animate-fade-in h-full flex flex-col`}
      >
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-2 flex-wrap">
            <span
              className={`${categoryColor} text-xs font-bold px-3 py-1.5 rounded-full shadow-md`}
            >
              {post.category}
            </span>
            <span
              className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-md ${
                post.type === "offer"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white"
                  : "bg-gradient-to-r from-purple-600 to-purple-500 text-white"
              }`}
            >
              {typeIcon} {typeLabel}
            </span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3 flex-grow leading-relaxed">
          {post.description}
        </p>

        <div className="flex justify-between items-center text-sm text-gray-500 pt-4 border-t border-gray-200">
          <span className="flex items-center">
            <svg
              className="w-4 h-4 mr-1"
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
          </span>
          {post.contact_info && (
            <span className="text-emerald-600 font-semibold flex items-center">
              <svg
                className="w-4 h-4 mr-1"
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
              Contact
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
