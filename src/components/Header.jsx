import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { signOut } from "../services/authService";
import NotificationBell from "./NotificationBell";

export default function Header() {
  const { user } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="text-3xl group-hover:scale-110 transition-transform">
                🌱
              </div>
              <span className="text-2xl font-bold text-emerald-700">
                Community Board
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-3">
            {user ? (
              <>
                <Link
                  to="/post/new"
                  className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-5 py-2.5 rounded-full hover:shadow-glow transition-all duration-300 font-bold flex items-center space-x-1"
                >
                  <span className="text-lg">+</span>
                  <span>New Post</span>
                </Link>
                <NotificationBell />
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-primary-600 transition-colors px-3 py-2 rounded-lg hover:bg-primary-50 font-medium"
                >
                  Profile
                </Link>
                <button
                  onClick={handleSignOut}
                  className="text-gray-700 hover:text-primary-600 transition-colors px-3 py-2 rounded-lg hover:bg-primary-50 font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-primary-600 transition-colors px-4 py-2 rounded-lg hover:bg-primary-50 font-medium"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-emerald-600 to-green-600 text-white px-5 py-2.5 rounded-full hover:shadow-glow transition-all duration-300 font-bold"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
