# Netflix Clone - Professor Submission Guide

## For Your Professor: Quick Setup (5 minutes)

### Prerequisites
- **Node.js** installed ([Download here](https://nodejs.org/))
- **Git** installed ([Download here](https://git-scm.com/))
- **OMDB API Key**: `7c3856a1` (already configured in the project)

---

## ⚡ Quick Start (Copy-Paste Commands)

### Step 1: Clone the Repository
```bash
git clone <YOUR_GITHUB_REPO_LINK>
cd Netflix_demo
```

### Step 2: Install Dependencies
```bash
npm install
```
> This downloads all required packages (React, Vite, Tailwind CSS, etc.)  
> **Note**: The `node_modules` folder (.gitignore) is NOT included in the repository

### Step 3: Start Development Server
```bash
npm run dev
```
> Output will show: `Local: http://localhost:5173`

### Step 4: Open in Browser
Click the link or go to: **http://localhost:5173**

---

## 🧪 Test with Demo Account

### Login Credentials:
- **Email**: `demo@example.com`
- **Password**: `123456`

### Quick Feature Test (2 minutes):
1. ✅ Sign Up (create new account)
2. ✅ Login (use demo credentials above)
3. ✅ Search for a movie (e.g., "Inception", "Avatar")
4. ✅ Click a movie card to see details
5. ✅ Scroll through trending movies
6. ✅ Logout

---

## 📁 Project Structure

```
Netflix_demo/
├── src/
│   ├── pages/           # Landing, SignUp, Login, Home
│   ├── components/      # Navbar, MovieCard, MovieRow, MovieModal, Footer
│   ├── services/        # OMDB API integration (omdb.js)
│   ├── utils/           # Authentication logic (auth.js)
│   ├── routes/          # Protected routes
│   ├── App.jsx          # Main app with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles & animations
├── public/              # Static assets
├── package.json         # Dependencies & scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS theme
├── postcss.config.js    # CSS processing
├── index.html           # HTML entry point
└── Documentation files (README.md, START_HERE.md, etc.)
```

---

## 🎯 Key Features Implemented

### ✅ Authentication System
- Sign Up with email validation
- Login with password (min 6 characters)
- Protected routes (unauthorized users redirected to login)
- Session management using localStorage
- Demo account for easy testing

### ✅ Movie Database Integration
- Real data from **OMDB API**
- 4 Movie Categories: Trending, Action, Comedy, Drama
- Search functionality (search for any movie)
- Movie details modal with: poster, rating, plot, cast, runtime, language, director

### ✅ Responsive Design
- Mobile-friendly layout
- Works on: phones, tablets, laptops
- Dark Netflix-style theme
- Smooth animations and hover effects

### ✅ User Interface
- Professional Netflix-style design
- Dark theme with custom colors
- Horizontal scrolling movie rows
- Movie cards with hover effects
- Responsive navigation bar

---

## 🔧 Troubleshooting

### Issue: `npm install` is slow
**Solution**: Wait 2-3 minutes. It downloads ~200MB of packages.

### Issue: Port 5173 already in use
**Solution**: Run with different port:
```bash
npm run dev -- --port 5174
```

### Issue: Movies not loading
**Solution**: Check internet connection. The app fetches movies from OMDB API.

### Issue: Can't login to demo account
**Solution**: 
- Make sure you typed: `demo@example.com` and `123456`
- Or create a new account by clicking "Sign Up"

---

## 📊 What's Being Evaluated

| Feature | Evidence in Code |
|---------|-----------------|
| **React Fundamentals** | Components (pages/, components/), Hooks (useState, useEffect, useRef, useNavigate) in all files |
| **Routing** | [src/App.jsx](src/App.jsx) - React Router v6 with protected routes |
| **API Integration** | [src/services/omdb.js](src/services/omdb.js) - Axios calls to OMDB API, Async handling |
| **Authentication** | [src/utils/auth.js](src/utils/auth.js) - User management, localStorage, password validation |
| **State Management** | useState & useEffect in every page and component (Home.jsx, MovieCard.jsx, etc.) |
| **Styling** | [tailwind.config.js](tailwind.config.js) - Custom theme, [src/index.css](src/index.css) - Custom animations |
| **Responsive Design** | All components use Tailwind responsive classes (sm:, md:, lg:) |
| **Error Handling** | MovieModal.jsx, Home.jsx - loading states, error messages, API error handling |

---

## 📚 Documentation Included

For more details, see these files in the project:

| Document | Purpose |
|----------|---------|
| [START_HERE.md](START_HERE.md) | Beginner-friendly quick start |
| [README.md](README.md) | Complete project overview |
| [TECHNICAL_DOCUMENTATION.md](TECHNICAL_DOCUMENTATION.md) | Architecture & database explanation |
| [TEST_GUIDE.md](TEST_GUIDE.md) | 36 comprehensive test cases |
| [DEPLOYMENT.md](DEPLOYMENT.md) | How to deploy to production |

---

## 🚀 To Test on Another Device (Same Network)

If you want to access the app from a phone/tablet on the same WiFi:

### Option 1: Using IP Address
```bash
npm run dev -- --host
```
> Output will show: `Network: http://192.168.x.x:5173`  
> Use this URL on your phone/tablet

### Option 2: Using ngrok (Public URL)
```bash
npm install -g ngrok
ngrok http 5173
```
> Get a public URL that works anywhere

---

## 📞 Questions or Issues?

Each code file has clear comments explaining the logic. Start with:
1. `src/App.jsx` - to understand routing
2. `src/pages/Home.jsx` - to see API integration
3. `src/utils/auth.js` - to understand authentication

---

## ✨ Final Notes

- **All dependencies already configured** in `package.json`
- **API key already set** in `src/services/omdb.js`
- **No backend server needed** - uses localStorage for user data
- **Ready to run** - just `npm install` and `npm run dev`

---

**Good luck with your submission!** 🎬
