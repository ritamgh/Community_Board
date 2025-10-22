import { supabase } from "./supabase";
import { createNotification } from "./notificationsService";

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
// Try multiple model names in case one doesn't work
const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "mixtral-8x7b-32768",
  "llama3-groq-70b-8192-tool-use-preview",
];

/**
 * Use Groq LLM to determine if posts semantically match
 */
async function analyzeMatches(newPost, candidatePosts) {
  if (
    !GROQ_API_KEY ||
    GROQ_API_KEY === "your_groq_api_key_here" ||
    candidatePosts.length === 0
  ) {
    console.warn(
      "Groq API key not configured or no candidates. Using all posts."
    );
    return candidatePosts;
  }

  // Try each model until one works
  for (const model of GROQ_MODELS) {
    try {
      console.log(`Using Groq model for semantic matching: ${model}`);

      // Format candidate posts for LLM
      const postsText = candidatePosts
        .map((post, idx) => `${idx + 1}. "${post.title}" - ${post.description}`)
        .join("\n");

      const requestBody = {
        model: model,
        messages: [
          {
            role: "system",
            content: `You are a helpful assistant that matches community posts based on semantic meaning. 
Analyze if posts are related even if they use different words (e.g., "bike repair" matches "bicycle fixing").
Return ONLY the numbers of matching posts (1-3 best matches), separated by commas. If no good matches, return "none".`,
          },
          {
            role: "user",
            content: `New post: "${newPost.title}" - ${newPost.description}

Which of these ${newPost.type === "offer" ? "requests" : "offers"} match this ${
              newPost.type
            }?

${postsText}

Return the numbers of the 1-3 best matches, or "none":`,
          },
        ],
        temperature: 0.3,
        max_tokens: 100,
      };

      const response = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(
          `Groq API error with model ${model}:`,
          response.status,
          errorText
        );
        continue; // Try next model
      }

      const data = await response.json();
      const result = data.choices[0]?.message?.content?.trim().toLowerCase();
      console.log(`Groq matching result:`, result);

      if (result === "none" || !result) {
        console.log("Groq found no semantic matches");
        return [];
      }

      // Parse the numbers from the response
      const matchIndices = result
        .split(/[,\s]+/)
        .map((num) => parseInt(num.trim()) - 1)
        .filter(
          (idx) => !isNaN(idx) && idx >= 0 && idx < candidatePosts.length
        );

      if (matchIndices.length > 0) {
        const matches = matchIndices.map((idx) => candidatePosts[idx]);
        console.log(
          `Groq found ${matches.length} semantic matches:`,
          matches.map((p) => ({ title: p.title, type: p.type }))
        );
        return matches;
      }

      // If parsing failed, return top 3 as fallback
      console.log("Could not parse Groq response, using top 3");
      return candidatePosts.slice(0, 3);
    } catch (error) {
      console.error(`Error with model ${model}:`, error);
      // Continue to next model
    }
  }

  // All models failed, return top 3 as fallback
  console.warn("All Groq models failed. Using simple fallback matching.");
  return candidatePosts.slice(0, 3);
}

/**
 * Get all posts of the opposite type from database
 */
async function getAllOppositePosts(newPost) {
  const oppositeType = newPost.type === "offer" ? "request" : "offer";

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("type", oppositeType)
    .neq("id", newPost.id)
    .neq("user_id", newPost.user_id); // Don't match with yourself

  if (error) {
    console.error("Error fetching opposite posts:", error);
    return [];
  }

  return data || [];
}

/**
 * Main function to find matches and create notifications
 */
export async function findMatches(newPost) {
  try {
    console.log(
      "MatchNotifier: Finding semantic matches for new post:",
      newPost.title
    );

    // Step 1: Get ALL posts of opposite type from database
    const oppositeType = newPost.type === "offer" ? "request" : "offer";
    console.log(`MatchNotifier: Looking for ${oppositeType} posts...`);

    const candidatePosts = await getAllOppositePosts(newPost);

    console.log(
      `MatchNotifier: Found ${candidatePosts.length} ${oppositeType} posts to analyze`
    );

    if (candidatePosts.length === 0) {
      console.log("MatchNotifier: No opposite-type posts exist yet");
      return { success: true, matchCount: 0 };
    }

    // Show what we're analyzing
    console.log(
      "Candidate posts:",
      candidatePosts.map((p) => ({
        title: p.title,
        description: p.description,
      }))
    );

    // Step 2: Use Groq to semantically match posts
    const topMatches = await analyzeMatches(newPost, candidatePosts);

    if (topMatches.length === 0) {
      console.log("MatchNotifier: No semantic matches found by AI");
      return { success: true, matchCount: 0 };
    }

    console.log(
      `MatchNotifier: AI found ${topMatches.length} semantic matches`
    );

    // Step 3: Create notifications for BOTH the new post author AND the matching post authors
    const notificationPromises = [];

    for (const match of topMatches) {
      // Get profiles for both users
      const { data: matchProfile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", match.user_id)
        .single();

      const { data: newPostProfile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", newPost.user_id)
        .single();

      const matchDisplayName = matchProfile?.display_name || "Someone";
      const newPostDisplayName = newPostProfile?.display_name || "Someone";

      // Notify the NEW post author about the existing match
      notificationPromises.push(
        createNotification({
          user_id: newPost.user_id,
          post_id: match.id,
          message: `Great news! ${matchDisplayName} posted "${match.title}" which might match your ${newPost.type}. Check it out!`,
        })
      );

      // Notify the EXISTING post author about the new match
      notificationPromises.push(
        createNotification({
          user_id: match.user_id,
          post_id: newPost.id,
          message: `Great news! ${newPostDisplayName} just posted "${newPost.title}" which might match your ${match.type}. Check it out!`,
        })
      );
    }

    await Promise.all(notificationPromises);

    console.log(
      `MatchNotifier: Created ${notificationPromises.length} notifications for ${topMatches.length} matches`
    );

    return {
      success: true,
      matchCount: topMatches.length,
      matches: topMatches,
    };
  } catch (error) {
    console.error("MatchNotifier: Unexpected error:", error);
    return { success: false, error };
  }
}
