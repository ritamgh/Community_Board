# 🌱 Community Board - Project Overview

## Project Description

A hyper-local skill and item sharing platform that promotes sustainable communities (UN SDG #11). Users can post offers (skills/items they can share) or requests (things they need), and an AI agent automatically matches them with relevant posts.

## 🎯 Core Features

### 1. User Authentication

- Sign up with email, password, and display name
- Secure login with Supabase Auth
- Protected routes for authenticated features
- Persistent sessions

### 2. Post Management

- Create posts as "Offers" or "Requests"
- Categories: Tools, Skills, Services, Equipment, Knowledge, Other
- Optional contact information
- Edit and delete your own posts
- View all posts from any user

### 3. Full-Text Search (Novel Feature)

- PostgreSQL full-text search with GIN indexing
- Searches across title, description, and category
- Results ranked by relevance using ts_rank
- Intelligent keyword matching with stemming

### 4. Agentic AI - MatchNotifier (Novel Feature)

- **Autonomous Agent** that runs on every new post
- **Tools Used**:
  - Groq LLM (Llama 3.1 70B) for text analysis
  - PostgreSQL full-text search for matching
- **Workflow**:
  1. Extract keywords from new post using AI
  2. Search database for opposite type posts
  3. Rank matches by relevance using AI
  4. Create in-app notifications for top 3 matches
- **Example**: Post "Need bike repair" → Finds "Bike mechanic services" → Notifies user

### 5. Real-Time Notifications

- In-app notification system
- Real-time updates via Supabase realtime
- Notification bell with unread count
- Click to view matched posts
- Mark as read functionality

### 6. User Profile

- View your statistics (total posts, offers, requests)
- See all your posts in one place
- Profile information display

## 🏗️ Technical Architecture

### Frontend

- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: TailwindCSS v4
- **State Management**: React Context API

### Backend

- **BaaS**: Supabase
- **Database**: PostgreSQL 17
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **Region**: ap-south-1

### AI/ML

- **LLM Provider**: Groq
- **Model**: llama-3.1-70b-versatile
- **Use Cases**: Keyword extraction, relevance ranking

## 📁 Project Structure

```
Community_Board/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── NotificationBell.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── SearchBar.jsx
│   │
│   ├── contexts/           # React contexts
│   │   └── AuthContext.jsx
│   │
│   ├── pages/             # Route pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── NewPost.jsx
│   │   ├── PostDetail.jsx
│   │   ├── Notifications.jsx
│   │   └── Profile.jsx
│   │
│   ├── services/          # Business logic & API calls
│   │   ├── supabase.js
│   │   ├── authService.js
│   │   ├── postsService.js
│   │   ├── notificationsService.js
│   │   └── matchNotifierAgent.js  # AI Agent
│   │
│   ├── App.jsx           # Main app with routing
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
│
├── public/               # Static assets
├── dist/                # Production build
│
├── README.md            # Full documentation
├── QUICKSTART.md        # 3-step setup guide
├── NEXT_STEPS.md        # What to do next
├── IMPLEMENTATION_SUMMARY.md  # Technical details
├── PROJECT_OVERVIEW.md  # This file
│
├── .env.example         # Environment variable template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # TailwindCSS config
└── postcss.config.js    # PostCSS config
```

## 🗄️ Database Schema

### Tables

**posts**

```sql
id              UUID PRIMARY KEY
user_id         UUID → auth.users
title           TEXT
description     TEXT
category        TEXT
contact_info    TEXT (optional)
type            TEXT ('offer' | 'request')
created_at      TIMESTAMPTZ
updated_at      TIMESTAMPTZ

-- GIN index on to_tsvector(title || description || category)
```

**notifications**

```sql
id              UUID PRIMARY KEY
user_id         UUID → auth.users
post_id         UUID → posts (optional)
message         TEXT
read            BOOLEAN (default: false)
created_at      TIMESTAMPTZ
```

**profiles**

```sql
id              UUID PRIMARY KEY → auth.users
email           TEXT
display_name    TEXT
created_at      TIMESTAMPTZ
```

### Row Level Security (RLS)

All tables have RLS enabled:

- **posts**: Anyone can read, authenticated users can create, owners can update/delete
- **notifications**: Users can only see their own notifications
- **profiles**: Anyone can read, users can update their own profile

## 🔄 User Flows

### 1. New User Registration

```
Visit site → Click "Sign Up" → Enter details →
Auto-login → Profile created → Browse posts
```

### 2. Creating an Offer

```
Login → Click "+ New Post" → Select "Offering" →
Fill form → Submit → AI agent triggered →
Matches found → Notifications sent to requesters →
Redirect to home
```

### 3. Creating a Request

```
Login → Click "+ New Post" → Select "Looking for" →
Fill form → Submit → AI agent triggered →
Find matching offers → Receive notifications →
Click notification → View matched post
```

### 4. Finding Posts

```
Home page → Use search bar → Enter keywords →
See ranked results → Click post → View details →
Contact poster (if contact info provided)
```

## 🤖 How the AI Agent Works

### Input

New post: "I need help fixing my bike chain"

### Process

1. **Keyword Extraction** (Groq LLM)

   ```
   Prompt: "Extract 3-5 main keywords from: I need help fixing my bike chain"
   Output: "bike fixing chain repair maintenance"
   ```

2. **Database Search** (PostgreSQL)

   ```sql
   SELECT * FROM search_posts('bike fixing chain repair')
   WHERE type = 'offer'  -- opposite of 'request'
   ORDER BY rank DESC
   ```

3. **Relevance Ranking** (Groq LLM)

   ```
   Prompt: "Rank these posts by relevance:
   1. Bike repair and maintenance help
   2. Mobile mechanic services
   3. Free bicycle tune-ups"
   Output: [1, 3, 2]
   ```

4. **Notification Creation**
   ```javascript
   createNotification({
     user_id: post.user_id,
     post_id: matched_post.id,
     message: "John posted 'Bike repair help' which matches your request!",
   });
   ```

### Output

User receives 1-3 notifications about relevant matches!

## 📊 Key Metrics

- **Code Files**: 20+ React components and services
- **Database Tables**: 3 (posts, notifications, profiles)
- **Migrations**: 3 applied successfully
- **Routes**: 7 pages
- **Build Size**: 422 KB (optimized)
- **CSS Size**: 19 KB (purged)

## 🎨 Design Highlights

### Color Scheme

- **Primary**: Teal/Green (#14b8a6) - Sustainability theme
- **Offers**: Blue shades - Giving
- **Requests**: Purple shades - Seeking
- **Categories**: Multi-colored badges

### UX Features

- Responsive design (mobile-first)
- Loading states for all async operations
- Empty states with helpful CTAs
- Form validation with real-time feedback
- Smooth transitions and hover effects
- Accessibility: semantic HTML, proper ARIA

## 🔐 Security Features

1. **Authentication**: Supabase Auth with email/password
2. **Row Level Security**: Database-level access control
3. **Protected Routes**: Client-side route protection
4. **Input Validation**: Form validation before submission
5. **SQL Injection Prevention**: Parameterized queries
6. **XSS Protection**: React's built-in escaping

## 🚀 Performance

- **Fast Builds**: Vite with hot module replacement
- **Optimized Search**: GIN indexes for full-text search
- **Real-time Updates**: WebSocket connections for notifications
- **Code Splitting**: Automatic with Vite
- **CSS Purging**: TailwindCSS removes unused styles

## 📱 Responsive Design

- **Mobile**: Single column layout, touch-friendly buttons
- **Tablet**: Two-column grid for posts
- **Desktop**: Three-column grid, full navigation

## 🌍 SDG #11 Alignment

**UN Sustainable Development Goal #11: Sustainable Cities and Communities**

This project promotes:

- ✅ Resource sharing (reduce consumption)
- ✅ Skill exchange (community resilience)
- ✅ Local connections (stronger neighborhoods)
- ✅ Circular economy (reuse over waste)
- ✅ Free access (inclusive communities)

## 📚 Documentation Files

1. **README.md** - Complete technical documentation
2. **QUICKSTART.md** - Fast 3-step setup
3. **NEXT_STEPS.md** - What to do after installation
4. **IMPLEMENTATION_SUMMARY.md** - Detailed technical breakdown
5. **PROJECT_OVERVIEW.md** - This high-level overview

## 🔧 Configuration Files

- **package.json** - Dependencies and scripts
- **vite.config.js** - Build configuration
- **tailwind.config.js** - Design system
- **postcss.config.js** - CSS processing
- **.env.example** - Environment variables template
- **eslint.config.js** - Code linting rules

## ✅ Testing Checklist

- [x] Build succeeds without errors
- [x] No linting errors
- [x] Database migrations applied
- [x] RLS policies configured
- [x] Full-text search function created
- [x] Authentication flow works
- [x] Posts CRUD operations work
- [x] Search returns ranked results
- [x] AI agent can be triggered
- [x] Notifications can be created
- [x] Real-time subscriptions work

## 🎓 Learning Outcomes

This project demonstrates:

- Modern React development with hooks
- Supabase backend integration
- Full-text search implementation
- Agentic AI workflow design
- Real-time data synchronization
- Authentication and authorization
- Responsive UI/UX design
- Production build optimization

## 🔮 Potential Extensions

- Image uploads for posts
- Geolocation-based filtering
- User ratings and reviews
- Direct messaging
- Email notifications
- Calendar integration for skill sharing
- Mobile app (React Native)
- Admin moderation dashboard

## 📞 Support Resources

- Supabase Docs: https://supabase.com/docs
- Groq Docs: https://console.groq.com/docs
- React Docs: https://react.dev
- TailwindCSS Docs: https://tailwindcss.com

## 🎉 Ready to Launch

The application is **production-ready** with:

- ✅ Complete feature set
- ✅ Secure authentication
- ✅ Optimized build
- ✅ Comprehensive documentation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design

Just add your Groq API key and you're ready to go!

```bash
npm run dev
```

---

**Built with React, Supabase, and Groq AI** ⚛️ 🔥 🤖
