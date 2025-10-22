import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
} from "../services/notificationsService";

export default function Notifications() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadNotifications();
  }, [user]);

  const loadNotifications = async () => {
    setLoading(true);
    const { data, error } = await getNotifications(user.id);
    if (error) {
      console.error("Error loading notifications:", error);
    } else {
      setNotifications(data || []);
    }
    setLoading(false);
  };

  const handleMarkAsRead = async (notificationId) => {
    await markAsRead(notificationId);
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead(user.id);
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              🔔 Notifications
            </h1>
            {unreadCount > 0 && (
              <p className="text-gray-700 text-lg font-medium">
                You have{" "}
                <span className="font-bold text-emerald-600">
                  {unreadCount}
                </span>{" "}
                unread notification{unreadCount !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="bg-linear-to-r from-emerald-600 to-green-600 text-white px-5 py-2.5 rounded-full hover:shadow-xl transition-all duration-300 font-bold shadow-lg"
            >
              Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center border border-gray-200 animate-fade-in">
            <div className="text-6xl mb-6">🔔</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              No notifications yet
            </h3>
            <p className="text-gray-600 text-lg mb-6">
              When you receive matches for your posts, they'll appear here
            </p>
            <Link
              to="/"
              className="inline-block bg-linear-to-r from-emerald-600 to-green-600 text-white px-8 py-3 rounded-full hover:shadow-glow transition-all duration-300 font-bold shadow-lg"
            >
              Browse posts
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-2xl shadow-md p-6 border-2 transition-all duration-300 hover:shadow-lg ${
                  !notification.read
                    ? "border-l-4 border-emerald-600 bg-emerald-50"
                    : "border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="text-gray-900 font-semibold text-lg">
                      {notification.message}
                    </p>
                    <p className="text-sm text-gray-600 mt-2 font-medium">
                      {new Date(notification.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {notification.post_id && (
                      <Link
                        to={`/post/${notification.post_id}?notification_id=${notification.id}`}
                        className="text-emerald-700 hover:text-emerald-800 font-bold underline"
                      >
                        View Post
                      </Link>
                    )}
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="text-gray-600 hover:text-gray-800 font-semibold"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
