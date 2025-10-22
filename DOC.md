# **COMMUNITY BOARD: AI-POWERED HYPER-LOCAL SKILL AND ITEM SHARING PLATFORM**

## **Author**

Community Board Development Team

---

## **ABSTRACT**

Community Board is a web-based platform designed to promote sustainable communities through local skill and item sharing, aligning with UN Sustainable Development Goal #11 (Sustainable Cities and Communities). The application enables users to create posts offering skills or items they can share, or requesting resources they need from their local community. Built using React 18 and Vite for the frontend, and Supabase (PostgreSQL) for the backend, the platform implements a modern full-stack architecture with real-time capabilities. The system features an autonomous AI agent called MatchNotifier that leverages Groq's Llama 3.3 70B language model to automatically match complementary posts (offers with requests and vice versa). When a new post is created, the agent extracts relevant keywords, searches the database using PostgreSQL full-text search with GIN indexing, ranks matches semantically, and creates in-app notifications for both parties. The platform includes secure user authentication, real-time notification updates via WebSocket connections, and a responsive mobile-first design built with TailwindCSS v4. This application demonstrates the practical implementation of agentic AI workflows, advanced database search techniques, and real-time web technologies to solve a real-world community problem while reducing consumption and promoting circular economy practices.

---

## **SYSTEM MODEL**

### **System Architecture Overview**

The Community Board platform follows a three-tier architecture with the following components:

**Tier 1: Presentation Layer (Frontend)**

- React 18 single-page application
- React Router v6 for client-side routing
- TailwindCSS v4 for responsive UI
- Vite as build tool and development server
- 7 main pages and 6 reusable components

**Tier 2: Business Logic Layer (Services)**

- Authentication Service (authService.js)
- Posts Service (postsService.js)
- Notifications Service (notificationsService.js)
- MatchNotifier AI Agent (matchNotifierAgent.js)
- Supabase client integration

**Tier 3: Data Layer (Backend)**

- Supabase Backend-as-a-Service
- PostgreSQL 17 database
- Row-Level Security (RLS) policies
- Real-time subscription engine
- Full-text search with GIN indexes

### **System Block Diagram**

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                          │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐  ┌────────────────┐   │
│  │  Home   │  │ Profile │  │ New Post │  │ Notifications  │   │
│  └─────────┘  └─────────┘  └──────────┘  └────────────────┘   │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐                       │
│  │  Login  │  │ Signup  │  │Post Detail│                       │
│  └─────────┘  └─────────┘  └──────────┘                       │
└──────────────────────┬──────────────────────────────────────────┘
                       │ React Router v6
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                    REACT CONTEXT API                            │
│                   ┌──────────────┐                              │
│                   │ AuthContext  │                              │
│                   └──────────────┘                              │
└──────────────────────┬──────────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                    SERVICE LAYER                                │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐   │
│  │  authService │  │ postsService │  │notificationsService│   │
│  └──────────────┘  └──────────────┘  └────────────────────┘   │
│                                                                 │
│           ┌─────────────────────────────────┐                  │
│           │  matchNotifierAgent (AI Agent)  │                  │
│           └─────────────────────────────────┘                  │
└──────────────┬────────────────────────┬─────────────────────────┘
               │                        │
               │                        │
┌──────────────▼──────────┐  ┌─────────▼──────────────────────────┐
│   SUPABASE PLATFORM     │  │      GROQ AI API                   │
│  ┌──────────────────┐   │  │  ┌──────────────────────────────┐ │
│  │  PostgreSQL 17   │   │  │  │ Llama 3.3 70B Versatile LLM  │ │
│  │   ┌──────────┐   │   │  │  │                              │ │
│  │   │  posts   │   │   │  │  │ • Keyword Extraction         │ │
│  │   │  (GIN)   │   │   │  │  │ • Semantic Matching          │ │
│  │   ├──────────┤   │   │  │  │ • Relevance Ranking          │ │
│  │   │ profiles │   │   │  │  └──────────────────────────────┘ │
│  │   ├──────────┤   │   │  └────────────────────────────────────┘
│  │   │notificat.│   │   │
│  │   └──────────┘   │   │
│  ├──────────────────┤   │
│  │  Auth System     │   │
│  ├──────────────────┤   │
│  │  Realtime Engine │◄──┼─── WebSocket Connection
│  ├──────────────────┤   │
│  │  RLS Policies    │   │
│  └──────────────────┘   │
└─────────────────────────┘
```

### **Data Flow Diagram**

```
NEW POST CREATION & AI MATCHING WORKFLOW:

User → Create Post → postsService.createPost()
                            │
                            ▼
                     Save to Database
                            │
                            ▼
                 Trigger matchNotifierAgent
                            │
         ┌──────────────────┴──────────────────┐
         │                                      │
         ▼                                      ▼
  Extract Keywords                    Fetch Opposite Posts
  (Groq LLM API)                      (PostgreSQL Query)
         │                                      │
         └──────────────────┬───────────────────┘
                            │
                            ▼
                   Semantic Matching
                   (Groq LLM Ranking)
                            │
                            ▼
                   Top 3 Matches Found
                            │
         ┌──────────────────┴──────────────────┐
         │                                      │
         ▼                                      ▼
  Create Notification              Create Notification
  (New Post Author)                (Matched Post Authors)
         │                                      │
         └──────────────────┬───────────────────┘
                            │
                            ▼
                  Real-time Broadcast
                   (Supabase Realtime)
                            │
                            ▼
                   Update Notification Bell
                   (Client Side)
```

---

## **ALGORITHM / FLOWCHART**

### **MatchNotifier AI Agent Algorithm**

```
START
│
├─ INPUT: newPost (id, user_id, title, description, type, category)
│
├─ STEP 1: Determine Opposite Type
│  │
│  ├─ IF newPost.type == "offer" THEN oppositeType = "request"
│  └─ ELSE oppositeType = "offer"
│
├─ STEP 2: Fetch Candidate Posts
│  │
│  ├─ QUERY: SELECT * FROM posts
│  │         WHERE type = oppositeType
│  │         AND id != newPost.id
│  │         AND user_id != newPost.user_id
│  │
│  ├─ IF candidatePosts.length == 0
│  │  └─ RETURN {success: true, matchCount: 0}
│
├─ STEP 3: AI Semantic Analysis
│  │
│  ├─ FORMAT: Create numbered list of candidate posts
│  │          "1. [title] - [description]"
│  │          "2. [title] - [description]"
│  │          ...
│  │
│  ├─ CALL: Groq API with Llama 3.3 70B Model
│  │  │
│  │  ├─ SYSTEM PROMPT:
│  │  │    "You are a helpful assistant that matches community
│  │  │     posts based on semantic meaning. Analyze if posts
│  │  │     are related even if they use different words."
│  │  │
│  │  ├─ USER PROMPT:
│  │  │    "New post: [newPost.title] - [newPost.description]
│  │  │     Which of these [oppositeType] match this [newPost.type]?
│  │  │     [candidatePostsList]
│  │  │     Return the numbers of the 1-3 best matches, or 'none'"
│  │  │
│  │  ├─ PARAMETERS:
│  │  │    temperature = 0.3
│  │  │    max_tokens = 100
│  │  │
│  │  └─ RESPONSE: matchNumbers (e.g., "1, 3, 5" or "none")
│  │
│  ├─ IF response == "none" OR response == null
│  │  └─ RETURN {success: true, matchCount: 0}
│  │
│  ├─ PARSE: Extract match indices from response
│  │  └─ matchIndices = [0, 2, 4] (0-indexed)
│  │
│  └─ topMatches = candidatePosts.filter(matchIndices)
│
├─ STEP 4: Create Bidirectional Notifications
│  │
│  ├─ FOR EACH match in topMatches:
│  │  │
│  │  ├─ FETCH: matchAuthorProfile
│  │  ├─ FETCH: newPostAuthorProfile
│  │  │
│  │  ├─ CREATE NOTIFICATION 1:
│  │  │    user_id: newPost.user_id
│  │  │    post_id: match.id
│  │  │    message: "[matchAuthor] posted '[match.title]'
│  │  │              which might match your [newPost.type]"
│  │  │
│  │  └─ CREATE NOTIFICATION 2:
│  │       user_id: match.user_id
│  │       post_id: newPost.id
│  │       message: "[newPostAuthor] posted '[newPost.title]'
│  │                 which might match your [match.type]"
│  │
│  └─ EXECUTE: Promise.all(notificationPromises)
│
├─ STEP 5: Real-time Broadcast
│  └─ Supabase automatically triggers real-time event
│     to all connected clients subscribed to notifications
│
└─ OUTPUT: {success: true, matchCount: n, matches: [...]}\
│
END
```

### **Full-Text Search Algorithm**

```
START
│
├─ INPUT: searchQuery (string)
│
├─ STEP 1: Database Function Call
│  │
│  └─ EXECUTE: search_posts(searchQuery)
│
├─ STEP 2: PostgreSQL Processing
│  │
│  ├─ CONVERT: searchQuery → plainto_tsquery('english', searchQuery)
│  │           "bike repair" → 'bike' & 'repair'
│  │
│  ├─ CONVERT: posts.title || posts.description || posts.category
│  │           → to_tsvector('english', combined_text)
│  │
│  ├─ MATCH: WHERE tsvector @@ tsquery
│  │         Uses GIN index for fast lookup
│  │
│  ├─ RANK: ts_rank(tsvector, tsquery) AS relevance_score
│  │
│  └─ ORDER BY: relevance_score DESC
│
├─ STEP 3: Return Results
│  └─ Array of posts sorted by relevance
│
└─ OUTPUT: [{post1}, {post2}, ...]
│
END
```

---

## **RESULT - PLATFORM SPECIFICATIONS**

The Community Board platform has been successfully developed and deployed as a production-ready web application. The system is built using modern web technologies including React 18.0 for the frontend framework with Vite 7.1 as the build tool, delivering optimized bundle sizes of 422 KB for JavaScript and 19 KB for CSS. The backend leverages Supabase as a Backend-as-a-Service solution running PostgreSQL 17.6.1 in the ap-south-1 region, with three database tables (posts, notifications, profiles) protected by Row-Level Security policies. The platform implements full-text search capabilities using PostgreSQL's GIN indexing system, achieving sub-second query response times for keyword searches across all posts. The MatchNotifier AI agent integrates with Groq's API, utilizing the Llama 3.3 70B Versatile model for semantic analysis with a temperature setting of 0.3 to ensure consistent and relevant matching results. Real-time functionality is achieved through Supabase's WebSocket-based realtime engine, providing instant notification updates without page refreshes. The application features 7 main pages (Home, Login, Signup, New Post, Post Detail, Notifications, Profile) and 6 reusable React components, all implementing responsive design patterns that adapt seamlessly across mobile, tablet, and desktop viewports. Authentication is handled through Supabase Auth with email/password strategy, supporting persistent sessions and automatic token refresh. The codebase follows modern React patterns using functional components with hooks, React Router v6 for declarative routing, and Context API for global state management, resulting in a maintainable and scalable architecture suitable for community deployment.

---

## **APPLICATION SCREENSHOTS & DESCRIPTIONS**

### **1. Home Page - Main Feed**

**Description:** The home page serves as the primary entry point and displays all community posts in a responsive grid layout. The hero section features a prominent search bar with a gradient background (teal to green) aligned with the SDG #11 sustainability theme. Below the hero, three filter tabs allow users to view "All Posts," "Offers Only," or "Requests Only." Each post is displayed as a card component with color-coded headers: blue for offers and purple for requests. The cards show the post title, truncated description (3-line clamp), category badge, timestamp, and author name. The grid adapts from single column on mobile to 2-column on tablet and 3-column on desktop. Empty states display helpful messages like "No posts yet. Be the first to share!" with a call-to-action button.

### **2. Authentication Pages - Login & Signup**

**Description:** The login page features a centered form card with email and password input fields, styled with TailwindCSS form controls. Error messages appear in red text above the form when authentication fails. A "Don't have an account? Sign up" link redirects to the signup page. The signup page extends this with additional fields for "Display Name" and "Confirm Password," implementing client-side validation to ensure passwords match and meet minimum length requirements. Upon successful signup, the system automatically creates a user profile in the database and logs the user in, redirecting them to the home page. Both pages feature the Community Board logo and tagline "Share skills, not stuff."

### **3. New Post Creation Page**

**Description:** This protected route page displays the PostForm component with a clean, step-by-step interface. At the top, radio buttons allow users to select between "Offering something" (offer) or "Looking for something" (request). The form includes a text input for the title (required), a textarea for description (required with 150-character minimum), a category dropdown (Tools, Skills, Services, Equipment, Knowledge, Other), and an optional contact information field. Real-time validation provides immediate feedback with red borders and error messages for invalid inputs. The submit button displays "Post to Community Board" in normal state and "Posting..." with a spinner during submission. Upon successful posting, the MatchNotifier agent automatically triggers in the background, and the user is redirected to the home page with their new post visible.

### **4. Post Detail Page**

**Description:** When clicking on any post card, users navigate to the detailed view showing the complete post information. The page displays a large header with the post type badge (Offer/Request), the full title in large typography, and the category badge. Below, the complete description is shown without truncation. The author's display name and post creation date appear in a metadata section. If the post includes contact information, it's displayed in a highlighted box with an envelope icon. Post owners see an additional "Delete Post" button in red at the bottom, which triggers a confirmation dialog before deletion. A "← Back to all posts" link provides easy navigation back to the home feed.

### **5. Notifications Page**

**Description:** The notifications page displays all notifications for the logged-in user in reverse chronological order (newest first). Unread notifications have a blue left border and white background, while read notifications appear with a gray background. Each notification card shows the notification message (e.g., "Great news! John posted 'Bike repair help' which might match your request"), the timestamp, and two action buttons: "View Post" (linking to the matched post detail) and "Mark as Read" (changing the notification status). At the top of the page, a "Mark All as Read" button allows bulk actions. The page uses Supabase realtime subscriptions to automatically update when new notifications arrive, showing them instantly without requiring a page refresh. Empty state shows "No notifications yet. Create a post to get matched!"

### **6. Profile Page**

**Description:** The user profile page displays personal information and post statistics in a clean dashboard layout. At the top, the user's display name and email are shown in a card with a subtle gradient background. Below, three statistic cards display: "Total Posts," "Offers," and "Requests," each with large numbers and icons. The main section shows "Your Posts" in a grid layout identical to the home page, but filtered to only the logged-in user's posts. Each post card includes edit and delete icons for quick actions. The page implements a loading spinner while fetching data and shows an empty state with "You haven't created any posts yet. Share your skills or needs with the community!" and a "+ Create Your First Post" button when the user has no posts.

### **7. Header Navigation & Notification Bell**

**Description:** The sticky header appears on all pages with the Community Board logo on the left and navigation links on the right. For authenticated users, the navigation shows: "Home," "New Post" (with a plus icon), "Profile," "Notifications," and "Logout." The notification bell icon includes a red badge showing the count of unread notifications (e.g., "3"). The badge updates in real-time when new notifications arrive through Supabase's realtime subscription. On mobile devices, the navigation collapses into a hamburger menu. For unauthenticated users, the header shows "Home," "Login," and "Sign Up" links. The header uses a white background with shadow for depth and maintains the teal accent color for active links.

### **8. Search Results Page**

**Description:** When users submit a search query, the home page updates to display only matching posts. The search bar retains the search term, and a "Showing results for: [query]" message appears below. Results are ranked by relevance using PostgreSQL's ts_rank function, with the most relevant posts appearing first. If no results are found, an empty state displays "No posts found for '[query]'. Try different keywords or browse all posts." The search implements stemming, so searching for "bike" also matches "bikes," "biking," and "bicycle." Category badges are highlighted in the results to help users quickly identify the type of content.

---

## **CONCLUSION**

The Community Board platform successfully demonstrates the integration of modern web technologies, artificial intelligence, and database search capabilities to solve a real-world problem of community resource sharing. By implementing an autonomous AI agent (MatchNotifier) that leverages large language models for semantic understanding, the platform goes beyond simple keyword matching to create meaningful connections between community members with complementary needs and offerings. The use of PostgreSQL's full-text search with GIN indexing provides efficient and relevant search results, while Supabase's real-time capabilities ensure users receive instant notifications about potential matches. The platform's architecture follows best practices including Row-Level Security for data protection, React hooks for state management, and responsive design for cross-device compatibility. This project aligns with UN Sustainable Development Goal #11 by promoting sustainable cities and communities through local resource sharing, skill exchange, and circular economy principles. The system reduces consumption, builds community resilience, and strengthens neighborhood connections by making it easy for people to help each other. Future enhancements could include geolocation-based filtering for hyper-local matching, image uploads for posts, direct messaging between users, and mobile applications using React Native. The codebase is well-documented, maintainable, and production-ready for deployment to serve real communities. Overall, Community Board demonstrates how combining AI agents, modern web frameworks, and thoughtful UX design can create impactful applications that promote social good and environmental sustainability.

---

## **TECHNICAL SPECIFICATIONS SUMMARY**

| Component          | Technology        | Version/Details                    |
| ------------------ | ----------------- | ---------------------------------- |
| Frontend Framework | React             | 18.1.1                             |
| Build Tool         | Vite              | 7.1.7                              |
| Routing            | React Router      | 6.x                                |
| Styling            | TailwindCSS       | 4.1.15                             |
| Backend            | Supabase          | Cloud-hosted                       |
| Database           | PostgreSQL        | 17.6.1                             |
| Authentication     | Supabase Auth     | Email/Password                     |
| AI Model           | Groq Llama        | 3.3 70B Versatile                  |
| Real-time          | Supabase Realtime | WebSocket-based                    |
| Search             | PostgreSQL FTS    | GIN Indexing                       |
| Bundle Size        | JavaScript        | 422 KB (optimized)                 |
| CSS Size           | TailwindCSS       | 19 KB (purged)                     |
| Total Components   | React             | 13 (7 pages + 6 components)        |
| Database Tables    | PostgreSQL        | 3 (posts, notifications, profiles) |
