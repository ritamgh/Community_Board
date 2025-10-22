import { useState } from "react";

export default function SearchBar({ onSearch, initialValue = "" }) {
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for skills or items... (e.g., 'bike repair', 'drill')"
          className="w-full px-6 py-4 pl-14 pr-32 text-lg text-gray-900 bg-white border-2 border-white/80 rounded-2xl focus:ring-2 focus:ring-white/50 focus:border-white shadow-lg transition-all duration-300 placeholder:text-gray-500"
        />
        <svg
          className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-primary-600 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary-600 to-primary-500 text-white px-6 py-2 rounded-xl hover:shadow-glow transition-all duration-300 font-medium"
        >
          Search
        </button>
      </div>
    </form>
  );
}
