import { supabase } from "./supabase";

export async function getAllPosts() {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  return { data, error };
}

export async function getPostById(id) {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();

  return { data, error };
}

export async function createPost(post) {
  const { data, error } = await supabase
    .from("posts")
    .insert([post])
    .select()
    .single();

  return { data, error };
}

export async function updatePost(id, updates) {
  const { data, error } = await supabase
    .from("posts")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  return { data, error };
}

export async function deletePost(id) {
  const { error } = await supabase.from("posts").delete().eq("id", id);

  return { error };
}

export async function searchPosts(query) {
  if (!query || query.trim() === "") {
    return getAllPosts();
  }

  const { data, error } = await supabase.rpc("search_posts", {
    query: query.trim(),
  });

  return { data, error };
}

export async function getPostsByUser(userId) {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return { data, error };
}

export async function getPostsByType(type) {
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("type", type)
    .order("created_at", { ascending: false });

  return { data, error };
}
