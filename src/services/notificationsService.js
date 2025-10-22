import { supabase } from "./supabase";

export async function getNotifications(userId) {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return { data, error };
}

export async function getUnreadCount(userId) {
  const { count, error } = await supabase
    .from("notifications")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("read", false);

  return { count, error };
}

export async function markAsRead(notificationId) {
  const { error } = await supabase
    .from("notifications")
    .update({ read: true })
    .eq("id", notificationId);

  return { error };
}

export async function markAllAsRead(userId) {
  const { error } = await supabase
    .from("notifications")
    .update({ read: true })
    .eq("user_id", userId)
    .eq("read", false);

  return { error };
}

export async function createNotification(notification) {
  // Use RPC function to bypass RLS permission issues
  const { data, error } = await supabase.rpc("create_notification", {
    p_user_id: notification.user_id,
    p_post_id: notification.post_id,
    p_message: notification.message,
  });

  return { data, error };
}

export function subscribeToNotifications(userId, callback) {
  const channel = supabase
    .channel(`notifications-${userId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        console.log("New notification inserted:", payload);
        callback(payload);
      }
    )
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "notifications",
        filter: `user_id=eq.${userId}`,
      },
      (payload) => {
        console.log("Notification updated (marked as read):", payload);
        callback(payload);
      }
    )
    .subscribe((status) => {
      console.log(`Subscription status for user ${userId}:`, status);
    });

  return channel;
}
