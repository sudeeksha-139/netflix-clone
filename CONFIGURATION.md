# Configuration Guide

## Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_OMDB_API_KEY=7c3856a1
VITE_OMDB_BASE_URL=https://www.omdbapi.com/
VITE_APP_NAME=Netflix Clone
```

**Note**: Currently, the API key is hardcoded in `src/services/omdb.js`. To use environment variables, update:

```javascript
// Before:
const OMDB_API_KEY = '7c3856a1';

// After:
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;
```

## Tailwind CSS Customization

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  netflix: {
    red: '#E50914',        // Change Netflix red
    black: '#141414',      // Change dark black
    darkGray: '#221F1F',   // Change dark gray
    gray: '#564D4D',       // Change medium gray
    lightGray: '#808080',  // Change light gray
  }
}
```

## Adding More Movie Categories

In `src/services/omdb.js`, add new functions:

```javascript
export const getSciFiMovies = async () => {
  return searchMovies('sci-fi');
};
```

Then in `src/pages/Home.jsx`:

```javascript
const [sciFiMovies, setSciFiMovies] = useState([]);
const [loadingSciFi, setLoadingSciFi] = useState(true);

// In useEffect:
const sciFi = await getSciFiMovies();
setSciFiMovies(sciFi.Search?.slice(0, 8) || []);

// In JSX:
<MovieRow
  title="🛸 Sci-Fi"
  movies={sciFiMovies}
  onMovieClick={handleMovieClick}
  isLoading={loadingSciFi}
/>
```

## Authentication Options

### Current (localStorage):
- Data stored locally on device
- Lost when cache cleared
- Good for demo/testing

### To upgrade to backend:
1. Create Node.js/Express backend
2. Replace auth functions in `src/utils/auth.js`
3. Use API calls instead of localStorage:

```javascript
// Replace localStorage with API calls
export const signUp = async (email, password) => {
  const response = await axios.post('/api/auth/signup', {
    email, password
  });
  return response.data;
};
```

## API Integration Options

### Current (OMDB):
- Free tier with API key
- Limited to OMDB's movie database
- Simple REST API

### Alternative APIs:
- **TMDB (The Movie Database)**: More popular, free API key
- **JustWatch**: Movie availability across platforms
- **IMDB Official**: Not publicly available

## Performance Optimizations

### 1. Image Lazy Loading
```javascript
// In MovieCard.jsx
<img
  src={posterUrl}
  loading="lazy"
  alt={movie.Title}
/>
```

### 2. Pagination
```javascript
// In MovieRow.jsx
const [page, setPage] = useState(1);
const [movies, setMovies] = useState([]);

const loadMore = () => {
  // Fetch next page
};
```

### 3. API Caching
```javascript
// In omdb.js
const cache = new Map();

export const searchMovies = async (title) => {
  if (cache.has(title)) {
    return cache.get(title);
  }
  const result = await omdbAPI.get(...);
  cache.set(title, result.data);
  return result.data;
};
```

## Deployment Options

### 1. Vercel (Recommended for Vite)
```bash
npm install -g vercel
vercel
```

### 2. Netlify
```bash
npm run build
# Drag dist/ folder to Netlify
```

### 3. GitHub Pages
```bash
npm install gh-pages --save-dev
# Update package.json scripts
npm run build
npm run deploy
```

### 4. Traditional Server
```bash
npm run build
# Upload dist/ folder to server
# Configure server to serve index.html for all routes
```

## Email/Password Upgrade

Currently uses localStorage. To add real email verification:

```javascript
// Send verification email
export const sendVerificationEmail = async (email) => {
  await emailService.send({
    to: email,
    subject: 'Verify your email',
    template: 'verification',
    link: `${APP_URL}/verify?token=${TOKEN}`
  });
};
```

## Two-Factor Authentication

```javascript
// Add phone number to signup
export const signUp = async (email, password, phone) => {
  // Generate 2FA code
  const code = generate6DigitCode();
  // Send via SMS
  await sendSMSCode(phone, code);
  // Verify during login
};
```

## Rate Limiting

Protect API endpoints from abuse:

```javascript
// In backend/middleware
export const rateLimit = (maxRequests = 100, timeWindow = 60000) => {
  const requests = new Map();
  
  return (req, res, next) => {
    const userId = req.user.id;
    const now = Date.now();
    
    if (!requests.has(userId)) {
      requests.set(userId, []);
    }
    
    const userRequests = requests.get(userId)
      .filter(time => now - time < timeWindow);
    
    if (userRequests.length >= maxRequests) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    
    userRequests.push(now);
    requests.set(userId, userRequests);
    next();
  };
};
```

## Monitoring & Analytics

Add Google Analytics:

```bash
npm install react-ga
```

```javascript
// In main.jsx
import GA from 'react-ga';
GA.initialize('G-XXXXXX');
GA.pageview(window.location.pathname);
```

## SSL/HTTPS

Required for production:

```bash
# Vercel/Netlify: Automatic
# Manual: Get from Let's Encrypt
certbot certonly --standalone -d yourdomain.com
```

---

For more help, see README.md or create an issue on GitHub.
