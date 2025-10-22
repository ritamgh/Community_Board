# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Get Your Groq API Key (Free)

1. Visit [https://console.groq.com](https://console.groq.com)
2. Sign up with your email (it's free!)
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key

### Step 2: Configure Environment

1. Copy the example environment file:

```bash
cp .env.example .env.local
```

2. Open `.env.local` and replace `your_groq_api_key_here` with your actual Groq API key:

```
VITE_GROQ_API_KEY=gsk_your_actual_key_here
```

**Note**: The Supabase credentials are already configured and ready to use!

### Step 3: Run the App

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

## 🎯 Try These Features

### 1. Create an Account

- Click "Sign Up"
- Enter your email, password, and display name
- You're in!

### 2. Create Your First Post

**Scenario A: Offering a Skill**

- Click "+ New Post"
- Select "Offering something"
- Title: "Bike repair help available"
- Description: "I can help fix flat tires, adjust brakes, and tune gears. Happy to help neighbors!"
- Category: Skills
- Contact: Your email or phone
- Submit!

**Scenario B: Looking for an Item**

- Click "+ New Post"
- Select "Looking for something"
- Title: "Need a drill for weekend project"
- Description: "Looking to borrow a power drill for a shelf installation this weekend"
- Category: Tools
- Submit!

### 3. Watch the MatchNotifier Magic ✨

1. Create a "request" post: "Need help fixing my bike chain"
2. The AI agent will automatically:
   - Extract keywords ("bike", "fixing", "chain")
   - Search for matching "offer" posts
   - Rank them by relevance
   - Create notifications for you!
3. Click the bell icon 🔔 to see your matches!

### 4. Try Full-Text Search

In the search bar, try:

- "bike repair" - finds all bike-related posts
- "drill" - finds tool lending posts
- "help" - finds various skill offerings

The search uses PostgreSQL's powerful full-text search with ranking!

## 🧪 Test the Complete Workflow

1. **User A** (You): Create account, post "Offering: Power tools lending"
2. **User B** (You in incognito): Create another account, post "Looking for: Drill"
3. Watch User B get a notification about User A's offer! 🎉

## 📝 Example Posts to Create

**Offers:**

- "Bike repair and maintenance help"
- "Lend my power drill and tools"
- "Free guitar lessons for beginners"
- "Can help with gardening advice"

**Requests:**

- "Need someone to help fix my bike"
- "Looking to borrow a ladder"
- "Want to learn basic coding"
- "Need gardening tips for balcony plants"

## 🔍 Understanding the AI Agent

When you create a post, the MatchNotifier agent:

1. **Analyzes** your post with Groq's Llama 3.1 model
2. **Searches** the database using full-text search
3. **Ranks** matches by relevance using AI
4. **Notifies** you of the top 3 matches

All happening automatically in the background!

## 🐛 Troubleshooting

**Issue**: Build errors

- **Solution**: Run `npm install` again

**Issue**: No notifications appearing

- **Solution**:
  - Check that VITE_GROQ_API_KEY is set in .env.local
  - Try creating posts with clear keywords ("bike", "drill", "help")
  - Make sure you're logged in

**Issue**: Search not working

- **Solution**: The database function is already created. Try searching for simple terms.

**Issue**: "Missing Supabase credentials" error

- **Solution**: Make sure .env.local exists and contains the credentials from .env.example

## 🎓 Learn More

- Check out the full [README.md](./README.md) for technical details
- Explore the code in `src/services/matchNotifierAgent.js` to see how the AI works
- Look at `src/services/postsService.js` to understand full-text search

## 🌱 Contributing to Sustainable Communities

This app supports **UN SDG #11: Sustainable Cities and Communities** by:

- Reducing waste through item sharing
- Building local connections
- Promoting skill exchange
- Creating circular economy practices

Share skills, not stuff! 🌍
