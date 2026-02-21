# Deployment Guide - Netflix Clone

Complete guide to deploy your Netflix Clone to production.

## Pre-Deployment Checklist

Before deploying, ensure:

- [ ] All tests pass (see TEST_GUIDE.md)
- [ ] No console errors in DevTools (F12)
- [ ] Build completes without errors: `npm run build`
- [ ] `.env.local` file is NOT committed to git
- [ ] API key is secure (no hardcoded sensitive keys in production)
- [ ] All features tested in production mode: `npm run preview`

---

## Build for Production

```bash
# Generate optimized build
npm run build

# Test production build locally
npm run preview
```

The `dist/` folder contains all files needed for deployment.

---

## Deployment Options

### Option 1: Vercel (⭐ Recommended for Vite)

**Easiest deployment for Vite React apps**

#### Step 1: Export GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/netflix-clone.git
git push -u origin main
```

#### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select your GitHub repository
4. Click "Import"
5. Configure:
   - Framework Preset: "Vite"
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add Environment Variables (if using):
   - `VITE_OMDB_API_KEY`: Your OMDB API key
7. Click "Deploy"

**Result:** Your app is live! You'll get a free domain like `netflix-clone.vercel.app`

#### Custom Domain
1. In Vercel dashboard → Settings → Domains
2. Add your custom domain (e.g., `netflix-clone.com`)
3. Follow DNS instructions for your domain provider

---

### Option 2: Netlify

**Easy deployment alternative**

#### Step 1: Connect Repository
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Select GitHub
4. Authorize Netlify
5. Choose your repository

#### Step 2: Configure Build
1. Branch: `main` (or your default branch)
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Click "Deploy"

#### Step 3: Environment Variables
1. Settings → Environment → Edit variables
2. Add `VITE_OMDB_API_KEY` if needed

**Deployment URL:** `YOUR_SITE_NAME.netlify.app`

---

### Option 3: GitHub Pages

**Free hosting directly from GitHub**

#### Step 1: Update package.json

Add to `package.json`:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/netflix-clone",
  "scripts": {
    "deploy": "vite build && gh-pages -d dist"
  },
  "devDependencies": {
    "gh-pages": "^6.1.0"
  }
}
```

#### Step 2: Update vite.config.js

```javascript
export default defineConfig({
  base: '/netflix-clone/',
  plugins: [react()],
})
```

#### Step 3: Deploy

```bash
npm install gh-pages --save-dev
npm run deploy
```

#### Step 4: Enable GitHub Pages
1. Go to repository Settings
2. Scroll to "Pages"
3. Source: Deploy from a branch
4. Branch: `gh-pages` / `root`
5. Save

**URL:** `https://YOUR_USERNAME.github.io/netflix-clone`

---

### Option 4: Traditional Hosting (Shared/VPS)

**For full control over server**

#### Step 1: Build
```bash
npm run build
```

#### Step 2: Upload Files
Using FTP or SSH:
1. Upload contents of `dist/` folder to your web root
2. Typical paths:
   - Shared hosting: `/public_html/`
   - VPS: `/var/www/netflix-clone/`

#### Step 3: Configure Server

**Apache (.htaccess in dist folder):**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx (nginx.conf):**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/netflix-clone;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

#### Step 4: SSL Certificate
```bash
# Using Certbot (Let's Encrypt)
certbot certonly --standalone -d yourdomain.com
```

---

### Option 5: Docker Deployment

**For containerized deployment**

#### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Create nginx.conf

```nginx
server {
    listen 80;
    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }
}
```

#### Build & Run

```bash
# Build Docker image
docker build -t netflix-clone:latest .

# Run container
docker run -p 80:80 netflix-clone:latest
```

#### Push to Docker Hub

```bash
docker tag netflix-clone:latest YOUR_USERNAME/netflix-clone:latest
docker login
docker push YOUR_USERNAME/netflix-clone:latest
```

---

## Post-Deployment Steps

### 1. Test Production Build
- [ ] Visit your deployed URL
- [ ] Test all features:
  - [ ] Sign up
  - [ ] Login
  - [ ] Search movies
  - [ ] View movie details
  - [ ] Logout
- [ ] Check responsive design on mobile
- [ ] Verify no console errors (F12)

### 2. Add Monitoring
```bash
npm install @sentry/react
```

```javascript
// In main.jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production"
});
```

### 3. Add Analytics
```bash
npm install react-ga
```

```javascript
// In App.jsx
import ReactGA from 'react-ga';

ReactGA.initialize('G-XXXXXXX');
ReactGA.pageview(window.location.pathname);
```

### 4. Enable CDN
Configure your hosting to use a CDN for static assets:
- Cloudflare (free tier available)
- AWS CloudFront
- Akamai
- Fastly

### 5. Database Backup
If using backend database:
```bash
# Automated daily backups
cron job: "mongodump --db netflix-clone --out /backups/`date +%Y%m%d`"
```

---

## Continuous Deployment (CD)

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Environment Variables for Production

Create `.env.production`:

```env
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY
VITE_OMDB_BASE_URL=https://www.omdbapi.com/
VITE_APP_NAME=Netflix Clone
```

**Never commit `.env.production` to git!**

---

## Performance Optimization

### 1. Minification
Vite automatically minifies in build:
```bash
npm run build
# Checking output
du -sh dist/
```

### 2. GZip Compression
Enable on server:

**Vercel/Netlify:** Automatic
**Nginx:**
```nginx
gzip on;
gzip_types text/plain text/css text/javascript;
gzip_min_length 1000;
```

### 3. Image Optimization
Add Next.js or ImageKit:
```bash
npm install next/image
```

### 4. Code Splitting
Vite automatically splits at route boundaries.

### 5. Caching Headers
**Nginx:**
```nginx
location ~* \.(js|css|jpg|png|gif)$ {
  expires 30d;
  add_header Cache-Control "public, immutable";
}
```

---

## SSL/HTTPS Configuration

### Vercel/Netlify
- Automatic SSL certificates
- HTTPS enforced by default

### Manual Installation
```bash
# Let's Encrypt (Free)
certbot certonly --authenticator standalone -d yourdomain.com

# Install certificate
sudo systemctl restart nginx
```

### Renew Certificate
```bash
certbot renew --dry-run  # Test
certbot renew            # Actual renewal
```

---

## Monitoring & Logging

### Error Tracking
- **Sentry**: Exception tracking
- **Rollbar**: Error monitoring
- **LogRocket**: Session replay

### Performance Monitoring
- **New Relic**: Application performance
- **DataDog**: Infrastructure monitoring
- **Google Analytics**: User behavior

---

## Scaling Considerations

### For High Traffic:
1. Use CDN for static assets
2. Use serverless functions for API
3. Add caching layer (Redis)
4. Use database read replicas
5. Implement rate limiting

### Load Balancing:
```nginx
upstream backend {
    server server1.com;
    server server2.com;
    server server3.com;
}

server {
    listen 80;
    location / {
        proxy_pass http://backend;
    }
}
```

---

## Rollback Procedure

### Vercel
1. Dashboard → Deployments
2. Click "..." on previous deployment
3. Select "Promote to Production"

### Netlify
1. Deploys tab
2. Select previous deploy
3. Click "Publish deploy"

### Manual Rollback
```bash
git revert COMMIT_HASH
git push origin main
npm run build && deploy
```

---

## Troubleshooting Deployment

### Issue: Blank Page
**Solution:**
- Check if `dist/` folder is uploaded correctly
- Verify server.conf routes all requests to `index.html`
- Check browser console for errors

### Issue: 404 on Refresh
**Solution:**
- Configure server to serve `index.html` for all routes
- This is a Single Page Application (SPA) requirement

### Issue: Styles Not Loading
**Solution:**
- Check if `base` path in vite.config.js matches deployment path
- Verify asset paths are relative, not absolute

### Issue: API Calls Failing
**Solution:**
- Verify OMDB API key is correct
- Check CORS if calling from different domain
- Test API endpoint directly in browser

### Issue: Slow Performance
**Solution:**
- Enable gzip compression
- Minify assets (check `dist/` file sizes)
- Use CDN for static files
- Optimize images

---

## Security Checklist

- [ ] API keys in environment variables (not hardcoded)
- [ ] HTTPS enabled (SSL certificate)
- [ ] Security headers configured:
  ```nginx
  add_header X-Content-Type-Options "nosniff";
  add_header X-Frame-Options "DENY";
  add_header X-XSS-Protection "1; mode=block";
  ```
- [ ] Input validation on forms
- [ ] CORS properly configured
- [ ] Dependencies updated (`npm update`)
- [ ] No sensitive data in error messages
- [ ] Regular security audits (`npm audit`)

---

## Maintenance

### Weekly
- [ ] Monitor error logs
- [ ] Check analytics for anomalies
- [ ] Review user feedback

### Monthly
- [ ] Update dependencies: `npm update`
- [ ] Run security audit: `npm audit`
- [ ] Review performance metrics
- [ ] Backup user data

### Quarterly
- [ ] Major dependency updates
- [ ] Code review and refactoring
- [ ] Load testing
- [ ] Security penetration testing

---

## Support

### Documentation
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Documentation](https://react.dev)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)

### Community Help
- GitHub Issues: Report bugs
- Stack Overflow: Ask questions
- React Discord: Community support

---

**Congratulations on deploying your Netflix Clone!** 🎉🍿

For questions or issues, refer to the specific platform's documentation or community forums.
