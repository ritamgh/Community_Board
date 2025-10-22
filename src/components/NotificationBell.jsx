import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  getUnreadCount,
  subscribeToNotifications,
} from "../services/notificationsService";

export default function NotificationBell() {
  const { user } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    // Get initial count
    const loadUnreadCount = async () => {
      const { count } = await getUnreadCount(user.id);
      setUnreadCount(count || 0);
    };

    loadUnreadCount();

    // Subscribe to new notifications with detailed logging
    console.log("Setting up realtime subscription for notifications...");
    const subscription = subscribeToNotifications(user.id, (payload) => {
      console.log("🔔 New notification received via realtime!", payload);
      // Immediately update the unread count
      loadUnreadCount();
    });

    return () => {
      console.log("Unsubscribing from notifications...");
      subscription?.unsubscribe();
    };
  }, [user]);

  return (
    <Link
      to="/notifications"
      className="relative p-2 rounded-lg hover:bg-emerald-50 transition-colors group"
      title={
        unreadCount > 0
          ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
          : "Notifications"
      }
    >
      <svg
        className="w-6 h-6 text-gray-700 group-hover:text-emerald-700 transition-colors"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center font-bold shadow-lg border-2 border-white px-1">
          {unreadCount}
        </span>
      )}
    </Link>
  );
}
