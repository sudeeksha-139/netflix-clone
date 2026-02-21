# 🚀 Quick Start Guide - Netflix Clone

## Step 1: Install Dependencies

Open terminal in the Netflix_demo folder and run:

```bash
npm install
```

This will install all required packages (React, Vite, Tailwind CSS, Axios, etc.)

## Step 2: Start Development Server

```bash
npm run dev
```

The app will automatically open at: **http://localhost:5173**

## Step 3: Test the Application

### Landing Page
- You're now on the Netflix Clone landing page
- Click "Get Started" or "Sign In"

### Create New Account
1. Click "Get Started" → Go to Sign Up page
2. Enter:
   - Email: `your-email@example.com`
   - Password: `password123` (min 6 chars)
   - Confirm Password: `password123`
3. Click "Create Account"
4. Redirects to Login page

### Login with Demo Account
1. Use this demo account (pre-created):
   - **Email**: `demo@example.com`
   - **Password**: `123456`
2. Click "Sign In"

### Or Login with Your New Account
1. Use the email and password you just created
2. Click "Sign In"

### Home Page (After Login)
- See movie categories: Trending, Action, Comedy, Drama
- **Search**: Click search icon in navbar, type movie title, press Enter
  - Example: "batman", "titanic", "avatar"
- **View Details**: Click on any movie card
  - Opens modal with full details (poster, rating, plot, cast, etc.)
- **Logout**: Click "Logout" button to return to login page

## File Structure

```
Netflix_demo/
├── src/
│   ├── components/        # UI Components
│   ├── pages/            # Page Components
│   ├── services/         # API Services (OMDB)
│   ├── utils/            # Auth utilities
│   ├── routes/           # Route protection
│   ├── App.jsx           # Main app
│   ├── main.jsx          # React entry
│   └── index.css         # Global styles
├── package.json          # Dependencies
├── vite.config.js        # Vite config
├── tailwind.config.js    # Tailwind config
├── index.html            # HTML entry
└── README.md            # Full documentation
```

## 🎬 Features Already Implemented

✅ **Authentication**
- Sign up with validation
- Login with credentials
- Protected routes
- Logout functionality
- localStorage for data persistence

✅ **Movies (OMDB API)**
- 4 movie categories (Trending, Action, Comedy, Drama)
- Search movies by title
- Full movie details modal
- IMDb ratings, plots, cast

✅ **UI/UX**
- Netflix dark theme
- Responsive design (mobile, tablet, desktop)
- Smooth animations
- Movie card hover effects
- Horizontal scrolling rows

## 🔧 Troubleshooting

### Port 5173 in use?
```bash
npm run dev -- --port 3000
```

### Node modules not installing?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Movies not loading?
- Check internet connection
- OMDB API might have rate limit
- Check browser console (F12) for errors

### localStorage not working?
- Enable cookies in browser settings
- Try incognito/private mode
- Clear browser cache

## 📱 Responsive Testing

**Mobile**: Open in phone browser or DevTools (F12 → Toggle device toolbar)
**Tablet**: Resize browser to 768px width or use iPad preset in DevTools
**Desktop**: Run normally (1920x1080 or larger)

## 📚 Next Steps

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Explore the app with demo account
4. Customize colors, add more genres, or integrate with other APIs
5. Deploy when ready: `npm run build`

## 🎯 Demo Account

Email: `demo@example.com`
Password: `123456`

Or create your own account during sign up!

---

**Happy watching!** 🍿🎬🎉
