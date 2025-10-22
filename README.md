# 🌱 Community Board - Local Skill & Item Sharing Platform

A hyper-local forum where people can offer skills or lend items for free, promoting sustainable communities in line with UN SDG #11 (Sustainable Cities and Communities).

## Features

### Core Functionality

- **Post Creation**: Users can create posts to offer or request skills/items
- **Full-Text Search**: Intelligent search powered by PostgreSQL's full-text search capabilities
- **User Authentication**: Secure signup and login with Supabase Auth
- **Real-time Notifications**: Get notified when you receive matches

### Agentic AI - MatchNotifier

The app includes an intelligent agent that:

1. Automatically triggers when a new post is created
2. Extracts keywords using Groq LLM (Llama 3.1)
3. Searches for matching posts (opposite type: offers↔requests)
4. Ranks matches by relevance using AI
5. Creates in-app notifications for potential matches

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (PostgreSQL + Auth + Realtime)
- **AI**: Groq API (Llama 3.1 70B)
- **Styling**: TailwindCSS
- **Routing**: React Router v6

## Database Schema

### Tables

- `posts` - User posts with full-text search index
- `notifications` - In-app notifications
- `profiles` - User profile information

### Security

- Row Level Security (RLS) enabled on all tables
- Users can only modify their own data
- Public read access for posts

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account
- A Groq API key

### Installation

1. Clone the repository:

```bash
cd Community_Board
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file in the root directory:

```
VITE_SUPABASE_URL=https://ppwqkdsrskkpkkrnwjgp.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
VITE_GROQ_API_KEY=your_groq_api_key_here
```

**Note**: The Supabase credentials above are for the pre-configured project. You can use them or create your own Supabase project.

4. Get a Groq API Key:

   - Visit [https://console.groq.com](https://console.groq.com)
   - Sign up for a free account
   - Create an API key
   - Add it to your `.env.local` file

5. Start the development server:

```bash
npm run dev
```

6. Open your browser to `http://localhost:5173`

## Usage Guide

### Creating an Account

1. Click "Sign Up" in the header
2. Enter your email, password, and display name
3. You'll be automatically logged in

### Creating a Post

1. Click "+ New Post" in the header (requires login)
2. Choose whether you're offering or requesting
3. Fill in the title, description, category, and optional contact info
4. Click "Post to Community Board"
5. The MatchNotifier agent will automatically find potential matches!

### Searching Posts

1. Use the search bar on the homepage
2. Type keywords like "bike repair" or "drill"
3. Results are ranked by relevance using full-text search

### Notifications

1. Click the bell icon in the header
2. View notifications about matching posts
3. Click "View Post" to see details
4. Mark notifications as read

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx
│   ├── NotificationBell.jsx
│   ├── PostCard.jsx
│   ├── PostForm.jsx
│   ├── ProtectedRoute.jsx
│   └── SearchBar.jsx
├── contexts/           # React contexts
│   └── AuthContext.jsx
├── pages/             # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── NewPost.jsx
│   ├── PostDetail.jsx
│   ├── Notifications.jsx
│   └── Profile.jsx
├── services/          # API and business logic
│   ├── supabase.js
│   ├── authService.js
│   ├── postsService.js
│   ├── notificationsService.js
│   └── matchNotifierAgent.js  # Agentic AI
├── App.jsx            # Main app component
└── main.jsx          # Entry point
```

## How the MatchNotifier Agent Works

1. **Post Creation**: User creates a new post
2. **Keyword Extraction**: Groq LLM analyzes the post and extracts main keywords
3. **Database Search**: Full-text search finds posts of the opposite type
4. **AI Ranking**: Groq ranks the matches by relevance
5. **Notification**: Top 3 matches generate notifications for the user

Example:

- User posts: "I need help fixing my bike"
- Agent finds: Existing posts about "bike repair" (offers)
- Creates notification: "John in your area offers 'Bike Repair Help'!"

## Database Migrations Applied

The following migrations were applied via Supabase MCP:

1. `create_base_tables` - Posts, notifications, profiles tables
2. `enable_rls_policies` - Row Level Security policies
3. `create_search_function` - Full-text search function

## Development

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Contributing

This project was built as a demonstration of:

- Full-text search in PostgreSQL
- Agentic AI workflows
- Real-time notifications
- Sustainable community building (SDG #11)

Feel free to fork and adapt for your community!

## License

MIT

## Contact

For questions or suggestions, please create an issue in the repository.
