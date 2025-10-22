import { useState } from "react";

const categories = [
  "Tools",
  "Skills",
  "Services",
  "Equipment",
  "Knowledge",
  "Other",
];

export default function PostForm({
  initialData = {},
  onSubmit,
  isLoading = false,
}) {
  const [formData, setFormData] = useState({
    title: initialData.title || "",
    description: initialData.description || "",
    category: initialData.category || "Tools",
    type: initialData.type || "offer",
    contact_info: initialData.contact_info || "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.length < 5) {
      newErrors.title = "Title must be at least 5 characters";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.length < 10) {
      newErrors.description = "Description must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Type Selection */}
      <div>
        <label className="block text-base font-bold text-gray-900 mb-3">
          What are you doing?
        </label>
        <div className="flex gap-6">
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="type"
              value="offer"
              checked={formData.type === "offer"}
              onChange={handleChange}
              className="mr-3 w-5 h-5 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-800 font-semibold text-lg group-hover:text-blue-600">
              Offering something
            </span>
          </label>
          <label className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name="type"
              value="request"
              checked={formData.type === "request"}
              onChange={handleChange}
              className="mr-3 w-5 h-5 text-purple-600 focus:ring-purple-500"
            />
            <span className="text-gray-800 font-semibold text-lg group-hover:text-purple-600">
              Looking for something
            </span>
          </label>
        </div>
      </div>

      {/* Title */}
      <div>
        <label
          htmlFor="title"
          className="block text-base font-bold text-gray-900 mb-2"
        >
          Title *
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="E.g., 'Bike repair help available' or 'Need a drill for weekend'"
          className={`w-full px-4 py-3 text-lg border-2 ${
            errors.title ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all`}
        />
        {errors.title && (
          <p className="mt-2 text-sm text-red-700 font-semibold">
            {errors.title}
          </p>
        )}
      </div>

      {/* Description */}
      <div>
        <label
          htmlFor="description"
          className="block text-base font-bold text-gray-900 mb-2"
        >
          Description *
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          placeholder="Provide more details about what you're offering or looking for..."
          className={`w-full px-4 py-3 text-lg border-2 ${
            errors.description ? "border-red-500" : "border-gray-300"
          } rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all`}
        />
        {errors.description && (
          <p className="mt-2 text-sm text-red-700 font-semibold">
            {errors.description}
          </p>
        )}
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor="category"
          className="block text-base font-bold text-gray-900 mb-2"
        >
          Category *
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all font-semibold text-gray-800"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Contact Info */}
      <div>
        <label
          htmlFor="contact_info"
          className="block text-base font-bold text-gray-900 mb-2"
        >
          Contact Information (Optional)
        </label>
        <input
          type="text"
          id="contact_info"
          name="contact_info"
          value={formData.contact_info}
          onChange={handleChange}
          placeholder="Email, phone, or other contact method"
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-300 ${
          isLoading ? "opacity-50 cursor-not-allowed" : "hover:-translate-y-0.5"
        }`}
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Posting...
          </span>
        ) : (
          "🚀 Post to Community Board"
        )}
      </button>
    </form>
  );
}
