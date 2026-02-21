# Netflix Clone - React + Vite + Tailwind CSS

A professional Netflix-style streaming application built with React, Vite, and Tailwind CSS. Features authentication, OMDB API integration for movie data, and a responsive Netflix-like UI.

## ✨ Features

### 🔐 Authentication
- **Sign Up**: Create new account with email and password validation
- **Login**: Secure login with credentials stored in localStorage
- **Protected Routes**: Access dashboard only when logged in
- **Logout**: Clear session and return to login page
- **Form Validation**: Email format and password length validation

### 🎬 Movie Database
- **OMDB API Integration**: Fetch real movie data
- **Search Functionality**: Search movies by title
- **Movie Categories**: Trending, Action, Comedy, Drama
- **Movie Details**: View comprehensive movie information including:
  - Poster, Title, Year, Genre
  - IMDb Rating, Plot, Actors
  - Runtime, Language, Director

### 🎨 UI/UX
- **Netflix Dark Theme**: Professional dark interface with red accents
- **Responsive Design**: Fully responsive for mobile, tablet, desktop
- **Smooth Animations**: Fade-in, slide-in, and hover effects
- **Movie Cards**: Netflix-style card layout with hover zoom effect
- **Horizontal Scroll**: Movie rows with left/right navigation arrows
- **Modal Details**: Click movie card to view full details

### 🏗️ Technical Stack
- **React 18**: Latest React with hooks
- **Vite**: Ultra-fast development server
- **React Router v6**: Client-side routing with protected routes
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls
- **Lucide React**: Beautiful SVG icons

## 📁 Project Structure

```
netflix-clone/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx      # Navigation bar with search
│   │   ├── MovieCard.jsx   # Individual movie card
│   │   ├── MovieRow.jsx    # Horizontal scrolling movie rows
│   │   ├── MovieModal.jsx  # Movie details modal
│   │   └── Footer.jsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Landing.jsx     # Landing/home page
│   │   ├── SignUp.jsx      # Sign up form
│   │   ├── Login.jsx       # Login form
│   │   └── Home.jsx        # Main movies dashboard
│   ├── services/           # API and external services
│   │   └── omdb.js         # OMDB API integration
│   ├── utils/              # Utility functions
│   │   └── auth.js         # Authentication logic
│   ├── routes/             # Routing components
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to project directory**
```bash
cd Netflix_demo
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
- The app will automatically open at `http://localhost:5173`
- If not, manually navigate to that URL

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📝 Usage Guide

### 1. **Landing Page**
- First page you see when opening the app
- Click "Get Started" to sign up
- Click "Sign In" to login

### 2. **Sign Up**
- Enter email address (must be valid format)
- Enter password (minimum 6 characters)
- Confirm password (must match)
- Click "Create Account"
- Redirects to login page

### 3. **Login**
- Enter registered email
- Enter password
- Click "Sign In"
- **Demo Credentials** to test:
  - Email: `demo@example.com`
  - Password: `123456`

### 4. **Home/Dashboard**
- View movie categories: Trending, Action, Comedy, Drama
- **Search Movies**: Click search icon in navbar and type movie title
- **View Details**: Click any movie card to open details modal
- **Movie Details**: See poster, rating, plot, cast, runtime, etc.
- **Logout**: Click logout button in navbar to return to login

## 🔑 API Integration

The app uses the **OMDB API** for movie data:

- **API Key**: `7c3856a1`
- **Base URL**: `https://www.omdbapi.com/`
- **Endpoints Used**:
  - Search: `?apikey=KEY&s=TITLE` - Search movies by title
  - Details: `?apikey=KEY&i=IMDB_ID&plot=full` - Get full movie details

### API Response Example
```json
{
  "imdbID": "tt0111161",
  "Title": "The Shawshank Redemption",
  "Year": "1994",
  "Poster": "https://...",
  "Type": "movie",
  "imdbRating": "9.3",
  "Genre": "Drama",
  "Plot": "Two imprisoned men...",
  "Actors": "Tim Robbins, Morgan Freeman...",
  "Runtime": "142 min",
  "Language": "English"
}
```

## 🔒 Authentication System

### LocalStorage Structure

**Users Database:**
```javascript
// Key: "netflix_users"
[
  {
    id: 1234567890,
    email: "user@example.com",
    password: "hashedPassword",
    createdAt: "2024-02-21T..."
  }
]
```

**Session:**
```javascript
// Key: "netflix_session"
{
  userId: 1234567890,
  email: "user@example.com",
  loggedInAt: "2024-02-21T...",
  token: "netflix_1234567890"
}
```

### Authentication Flow
1. User signs up → Credentials stored in localStorage
2. User logs in → Session created
3. Protected routes check session → Access granted/denied
4. User logs out → Session cleared

## 🎨 Tailwind CSS Customization

The project includes Netflix-specific color palette:

```javascript
colors: {
  netflix: {
    red: '#E50914',           // Netflix red
    black: '#141414',         // Dark black
    darkGray: '#221F1F',      // Dark gray
    gray: '#564D4D',          // Medium gray
    lightGray: '#808080',     // Light gray
  }
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl)

All components are fully responsive with Tailwind's responsive prefixes.

## ⚙️ Key Technologies

| Library | Version | Purpose |
|---------|---------|---------|
| React | 18.2.0 | UI framework |
| Vite | 5.0 | Build tool |
| Tailwind CSS | 3.4 | Styling |
| React Router | 6.20 | Routing |
| Axios | 1.6 | HTTP requests |
| Lucide React | 0.292 | Icons |

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### OMDB API rate limit reached
- Wait a few hours or use different search terms
- Each API key has limited requests per day

### Movies not loading
- Check internet connection
- Verify OMDB API is accessible
- Check browser console for errors

### localStorage not working
- Ensure cookies/storage is enabled in browser
- Try incognito/private mode
- Clear browser cache and retry

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [OMDB API](https://www.omdbapi.com)

## 📄 License

This project is for educational purposes only. Netflix is a registered trademark of Netflix Inc.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project for learning purposes.

---

**Created**: February 2024  
**Last Updated**: February 2024  
**Version**: 1.0.0
