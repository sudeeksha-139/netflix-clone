# 🎬 Netflix Clone - Technical Documentation

## Complete Technical Architecture & Stack Overview

---

## 🏗️ ARCHITECTURE OVERVIEW

### **Current Architecture (Client-Only)**

```
┌─────────────────────────────────────────┐
│         Browser (Client Side)           │
├─────────────────────────────────────────┤
│                                         │
│  React App (React 18 + Vite)           │
│  ├── Components (Navbar, MovieCard)    │
│  ├── Pages (Login, Home, etc)          │
│  └── Services (API calls)              │
│                                         │
│  State Management                      │
│  ├── React Hooks (useState, useEffect) │
│  └── localStorage (Data Storage)       │
│                                         │
│  Styling                               │
│  └── Tailwind CSS + Custom CSS         │
│                                         │
└─────────────────────────────────────────┘
         │                      │
         │                      │
         ▼                      ▼
   ┌──────────────┐      ┌──────────────┐
   │ OMDB API     │      │ localStorage │
   │ (Movie Data) │      │ (User Data)  │
   └──────────────┘      └──────────────┘
```

---

## 💾 DATABASE & STORAGE ANALYSIS

### **Current Setup (No Backend)**

| Component | Technology | Used For | Storage Type |
|-----------|-----------|----------|--------------|
| User Accounts | localStorage | Store email/password | Browser Local |
| Session Data | localStorage | Store login info | Browser Local |
| Movie Data | OMDB API | Fetch movies | External API |
| App State | React Hooks | Component state | Memory (RAM) |

### **localStorage Structure**

**1. Users Database (When you sign up)**
```javascript
// Key: "netflix_users"
[
  {
    id: 1708519200000,
    email: "user@example.com",
    password: "password123",  // Note: Not encrypted (demo only!)
    createdAt: "2024-02-21T10:20:00.000Z"
  }
]
```

**2. Session/Login Information**
```javascript
// Key: "netflix_session"
{
  userId: 1708519200000,
  email: "user@example.com",
  loggedInAt: "2024-02-21T10:25:00.000Z",
  token: "netflix_1708519200000"
}
```

**3. How It Works:**
- Stored in **Browser's localStorage** (~5-10MB limit)
- Data persists across page refreshes
- Data deleted when browser cache is cleared
- No server involved
- **⚠️ Not secure for production**

---

## 🎨 FRONTEND TECHNOLOGY STACK

### **What is the Frontend?**

The entire application running in your browser is the frontend.

### **Frontend Technologies**

| Technology | Version | Purpose | Location |
|-----------|---------|---------|----------|
| **React** | 18.2.0 | UI Framework & Component Library | `src/*.jsx`, `src/components/`, `src/pages/` |
| **Vite** | 5.0.8 | Build tool & Dev Server | `vite.config.js` |
| **Tailwind CSS** | 3.4.1 | Responsive styling framework | `src/index.css`, `tailwind.config.js` |
| **React Router** | 6.20.0 | Client-side routing/navigation | `src/routes/`, `src/App.jsx` |
| **Axios** | 1.6.2 | HTTP client for API calls | `src/services/omdb.js` |
| **Lucide React** | 0.292.0 | Icon library | All components |
| **PostCSS** | 8.4.32 | CSS processing | `postcss.config.js` |
| **Autoprefixer** | 10.4.16 | CSS vendor prefixes | `postcss.config.js` |

### **File Structure**

```
src/
├── App.jsx                 # Main app with routing
├── main.jsx               # React entry point
├── index.css              # Global styles + animations
│
├── components/            # Reusable UI components
│   ├── Navbar.jsx        # Navigation + search (uses hooks)
│   ├── MovieCard.jsx     # Movie card display (uses state)
│   ├── MovieRow.jsx      # Scrollable rows (uses ref)
│   ├── MovieModal.jsx    # Modal dialog (uses state + API)
│   └── Footer.jsx        # Footer component
│
├── pages/                 # Page components
│   ├── Landing.jsx       # Intro page (no API calls)
│   ├── SignUp.jsx        # Registration form (uses auth util)
│   ├── Login.jsx         # Login form (uses auth util)
│   └── Home.jsx          # Dashboard (API calls to OMDB)
│
├── services/              # External service integration
│   └── omdb.js           # OMDB API client (Axios)
│
├── utils/                 # Helper functions
│   └── auth.js           # localStorage operations
│
└── routes/                # Route components
    └── ProtectedRoute.jsx # Route protection logic
```

### **How Frontend Components Work**

**Example: [src/pages/Home.jsx](src/pages/Home.jsx)**
```javascript
import { useState, useEffect } from 'react';
import MovieRow from '../components/MovieRow';
import { searchMovies } from '../services/omdb';

export default Home = () => {
  const [movies, setMovies] = useState([]);      // State
  const [loading, setLoading] = useState(true);  // State
  
  useEffect(() => {
    // Fetch when component mounts
    searchMovies('trending').then(data => {
      setMovies(data.Search);
      setLoading(false);
    });
  }, []);  // Dependencies
  
  return (
    <div>
      {/* Render movies from state */}
      <MovieRow movies={movies} loading={loading} />
    </div>
  );
};
```

This shows:
- **useState** = Local component state
- **useEffect** = Side effects (API calls)
- **Props** = Pass data to child components
- **Conditional Rendering** = Show/hide based on state

---

## 🔌 BACKEND SITUATION

### **Current Status: NO BACKEND**

| Aspect | Current | What This Means |
|--------|---------|-----------------|
| Server | None | App runs 100% in browser |
| Database | None | Uses localStorage only |
| Authentication | Client-side | No server verification |
| API Calls | OMDB Only | Only for movie data |
| Deployment | Static hosting | Deploy just the `dist/` folder |

### **Why No Backend Currently?**

1. **Simplicity** - All code in frontend (easier to understand/learn)
2. **Speed** - No API roundtrip for basic operations
3. **Cost** - Minimal hosting costs
4. **Demo** - Good for learning/prototyping

### **What Would a Backend Look Like?**

```
CURRENT (No Backend):
Browser → localStorage → OMDB API

WITH BACKEND:
Browser → Backend Server → Database
                  ↓
           OMDB API (optional)
```

---

## 🌐 API INTEGRATION (External)

### **OMDB API (Movie Data)**

**What is it?**
- External service that provides movie information
- Like Wikipedia for movies
- Free API with API key

**How it's used:**

```javascript
// In src/services/omdb.js
const OMDB_API_KEY = '7c3856a1';

// Search movies
GET https://www.omdbapi.com/?apikey=7c3856a1&s=batman

// Get movie details
GET https://www.omdbapi.com/?apikey=7c3856a1&i=tt0468569&plot=full

// Response:
{
  "imdbID": "tt0468569",
  "Title": "The Dark Knight",
  "Year": "2008",
  "Rated": "PG-13",
  "Runtime": "152 min",
  "Genre": "Action, Crime, Drama",
  "Plot": "Batman...",
  "Actors": "Christian Bale, Heath Ledger...",
  "imdbRating": "9.0"
}
```

**How Frontend Calls It:**

```javascript
// src/services/omdb.js
import axios from 'axios';

export const searchMovies = async (title) => {
  const response = await axios.get('https://www.omdbapi.com/', {
    params: {
      apikey: '7c3856a1',
      s: title,
      type: 'movie'
    }
  });
  return response.data;  // Returns movies array
};

// In src/pages/Home.jsx
const results = await searchMovies('batman');
setMovies(results.Search);  // Update state
```

---

## 🔐 AUTHENTICATION FLOW (Client-Only)

### **Sign Up Flow**

```
User Input (Sign Up Page)
        ↓
  Form Validation (email, password)
        ↓
  Check if user already exists (localStorage)
        ↓
  Create user object
        ↓
  Store in localStorage["netflix_users"]
        ↓
  Redirect to Login Page
```

**Code: [src/utils/auth.js](src/utils/auth.js)**
```javascript
export const signUp = (email, password) => {
  // Validate
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Invalid email' };
  }

  // Get existing users from localStorage
  const users = JSON.parse(localStorage.getItem('netflix_users')) || [];
  
  // Check if user exists
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }

  // Create new user
  const newUser = { id: Date.now(), email, password };
  users.push(newUser);
  
  // Save to localStorage
  localStorage.setItem('netflix_users', JSON.stringify(users));
  
  return { success: true };
};
```

### **Login Flow**

```
User Input (Login Page)
        ↓
Find matching user in localStorage
        ↓
Verify email & password match
        ↓
Create session object
        ↓
Store session in localStorage["netflix_session"]
        ↓
Redirect to Home Page
```

### **Protected Routes**

```
User tries to access /home
        ↓
Check if localStorage["netflix_session"] exists
        ↓
If YES → Show Home Page
If NO  → Redirect to /login
```

**Code: [src/routes/ProtectedRoute.jsx](src/routes/ProtectedRoute.jsx)**
```javascript
export const ProtectedRoute = ({ children }) => {
  if (!isLoggedIn()) {  // Check if session exists
    return <Navigate to="/login" />;
  }
  return children;  // Show protected page
};
```

---

## 📊 DATA FLOW DIAGRAM

### **1. Movie Search Flow**

```
User Types "batman" → Search Button
           ↓
    [src/components/Navbar.jsx]
    Calls: onSearch("batman")
           ↓
    [src/pages/Home.jsx]
    handleSearch() function
           ↓
    [src/services/omdb.js]
    searchMovies("batman")
           ↓
    Axios HTTP Request
           ↓
    OMDB API Returns:
    {
      Search: [
        { Title: "Batman Begins", imdbID: "tt0372784" },
        { Title: "The Dark Knight", imdbID: "tt0468569" }
      ]
    }
           ↓
    setSearchResults(data.Search)
           ↓
    Re-render with results
           ↓
    User sees movie cards
```

### **2. Movie Details Flow**

```
User Clicks Movie Card
           ↓
    [src/components/MovieCard.jsx]
    onClick → onCardClick(movie)
           ↓
    [src/pages/Home.jsx]
    handleMovieClick(movie)
    setSelectedMovie(movie)
    setModalOpen(true)
           ↓
    [src/components/MovieModal.jsx]
    Opens modal, fetches details
    getMovieDetails(movie.imdbID)
           ↓
    OMDB API Returns Full Details:
    {
      Title: "...",
      Plot: "...",
      Actors: "...",
      Runtime: "...",
      Genre: "...",
      Director: "..."
    }
           ↓
    setDetails(data)
    Re-render modal
           ↓
    User sees full movie info
```

### **3. State Management Flow**

```
Component State (useState)
    ↓
Home.jsx
├── [movies, setMovies]           // Movie list
├── [selectedMovie, setSelectedMovie]
├── [modalOpen, setModalOpen]
├── [loading, setLoading]
└── [error, setError]

MovieModal.jsx
├── [details, setDetails]         // Full movie info
└── [loading, setLoading]

Navbar.jsx
├── [searchOpen, setSearchOpen]
├── [searchQuery, setSearchQuery]
└── [mobileMenuOpen, setMobileMenuOpen]
```

---

## 🛠️ DEVELOPMENT WORKFLOW

### **How Code Changes Get to Browser**

```
You edit src/pages/Home.jsx
        ↓
Vite detects file change (HMR)
        ↓
Vite builds the changed file
        ↓
Vite sends update to browser
        ↓
React hot-reloads component
        ↓
Browser shows changes instantly
(No page refresh needed!)
```

### **Build Process**

```
npm run dev
        ↓
Vite starts dev server
        ↓
Reads index.html
        ↓
Loads src/main.jsx
        ↓
Mounts React App
        ↓
Vite watches for changes
        ↓
Auto-rebuilds on save
```

---

## 🚀 PRODUCTION BUILD PROCESS

```
npm run build
        ↓
Vite minifies all files
├── JavaScript minified
├── CSS minified
├── Images optimized
└── Bundle split by routes
        ↓
Creates dist/ folder:
├── index.html
├── assets/
│   ├── main.js (minified React)
│   ├── main.css (minified Tailwind)
│   └── vendor.js (dependencies)
└── ...
        ↓
dist/ folder is deployed
(All files are static - no server needed!)
```

---

## 📈 COMPONENT HIERARCHY

```
App (Root)
│
└── Router
    ├── Landing Page (public)
    │   └── Hero Section
    │
    ├── SignUp Page (public)
    │   ├── Email Input
    │   ├── Password Input
    │   └── Form Submit
    │
    ├── Login Page (public)
    │   ├── Email Input
    │   ├── Password Input
    │   └── Form Submit
    │
    └── Home Page (protected)
        ├── Navbar
        │   ├── Logo
        │   ├── Search Bar
        │   └── Logout Button
        │
        ├── Hero Section
        │
        ├── MovieRow (×4)
        │   └── MovieCard (×8)
        │       └── Hover Effects
        │
        ├── MovieModal (conditional)
        │   ├── Image
        │   ├── Title, Rating
        │   ├── Plot
        │   ├── Cast
        │   └── Close Button
        │
        └── Footer
            ├── Social Links
            ├── Company Links
            └── Copyright
```

---

## 🔄 HOW REQUESTS WORK

### **API Request Example: Search Movies**

```javascript
// request: axios.get()
GET /
Host: www.omdbapi.com
Query Params:
  - apikey: 7c3856a1
  - s: batman
  - type: movie
  - page: 1

// response: .data
{
  "Search": [
    {
      "Title": "Batman Begins",
      "Year": "2005",
      "imdbID": "tt0372784",
      "Type": "movie",
      "Poster": "https://..."
    },
    ...
  ],
  "totalResults": "387",
  "Response": "True"
}
```

### **No Backend Requests**

Since there's no backend server, there are no requests to:
- Authentication server
- User database
- Session management server

Everything happens in the browser!

---

## 📦 DEPENDENCIES BREAKDOWN

### **Core Dependencies**

```json
{
  "react": "^18.2.0"              // UI Library
  "react-dom": "^18.2.0"          // React for browsers
  "react-router-dom": "^6.20.0"   // Page navigation
  "axios": "^1.6.2"               // API requests
  "lucide-react": "^0.292.0"      // Icons
}
```

### **Dev Dependencies (Build Tools)**

```json
{
  "vite": "^5.0.8"                // Build tool
  "@vitejs/plugin-react": "^4.2.1" // React support in Vite
  "tailwindcss": "^3.4.1"         // CSS framework
  "postcss": "^8.4.32"            // CSS processor
  "autoprefixer": "^10.4.16"      // Add browser prefixes
  "@types/react": "^18.2.37"      // React types
  "@types/react-dom": "^18.2.15"  // React DOM types
}
```

---

## 🎓 TECHNOLOGY SUMMARY TABLE

| Layer | Technology | Why Used | What It Does |
|-------|-----------|----------|------------|
| **Frontend Framework** | React 18 | Builds interactive UIs | Creates components, manages state |
| **Build Tool** | Vite | Fast development | Bundles and serves code |
| **Styling** | Tailwind CSS | Responsive design | Utility classes for styling |
| **Routing** | React Router v6 | Multiple pages | Navigates between pages |
| **HTTP Client** | Axios | API calls | Fetches movie data from OMDB |
| **Icons** | Lucide React | Beautiful icons | SVG icons for UI |
| **State** | React Hooks | Managing data | useState, useEffect, useRef |
| **Data Storage** | localStorage | Persist user data | Stores user accounts & sessions |
| **API Source** | OMDB API | Movie database | Real movie data |
| **CSS Processing** | PostCSS | Vendor prefixes | Makes CSS compatible |

---

## ✅ WHAT YOU HAVE

✅ **Frontend Only** - React running in browser  
✅ **No Backend Server** - All logic in JavaScript  
✅ **No Database Server** - Uses localStorage  
✅ **Static Hosting** - Can deploy to Vercel, Netlify, etc.  
✅ **External API** - OMDB for movie data  
✅ **Full Authentication** - Client-side only  

---

## 🔄 CLIENT-SIDE ONLY ARCHITECTURE

This app is **100% client-side**:

```
Traditional Web App:
┌──────────┐              ┌──────────┐              ┌──────────┐
│  Browser │ ←→ Internet ←→ │ Backend  │ ←→ Internet ←→ │ Database │
└──────────┘              └──────────┘              └──────────┘
  (React)                   (Node.js)                (MongoDB)

Netflix Clone App:
┌──────────────────────────────────┐
│         Browser                   │
│  ├── React App                   │
│  ├── Tailwind CSS                │
│  ├── localStorage (user data)    │
│  └── Axios (API calls)           │
└──────────────────────────────────┘
           ↓        ↓
        ┌────────┬──────────┐
        │ OMDB   │ localStorage
        │ API    │ (user data)
        └────────┴──────────┘
```

---

## 🚀 TO UPGRADE TO A REAL BACKEND

If you want to add a backend server in the future:

```
1. Create Node.js/Express server
2. Create MongoDB database
3. Replace auth.js functions with API calls
4. Replace localhost storage with server database
5. Add JWT tokens for security
6. Deploy backend separately

// Current:
const result = signUp(email, password);

// After upgrade:
const result = await axios.post('/api/auth/signup', {
  email, password
});
```

---

## 📋 SUMMARY

| Aspect | Current Solution |
|--------|------------------|
| **Frontend** | React 18 + Vite + Tailwind |
| **Backend** | ❌ None (client-only) |
| **Database** | localStorage (5MB max) |
| **Authentication** | Browser-based |
| **Movie Data** | OMDB API (external) |
| **Hosting** | Static (Vercel, Netlify, etc.) |
| **Cost** | Very Low (free tier available) |
| **Security** | Good for demo, needs upgrade for production |

---

**This is a frontend-only application - everything runs in the browser!** 🌐

For production with user accounts, add a backend server and real database. See DEPLOYMENT.md for options.
