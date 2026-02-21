# Testing Guide - Netflix Clone

Complete step-by-step guide to test all features of the Netflix Clone application.

## Pre-Setup Tests

### 1. Project Structure
- [ ] Navigate to project folder
- [ ] Verify all files are present (use `ls` or file explorer)
- [ ] Check `package.json` contains all dependencies

```bash
cd Netflix_demo
npm install
```

### 2. Development Server
```bash
npm run dev
```
- [ ] Server starts without errors
- [ ] Browser opens automatically at localhost:5173
- [ ] No console errors (F12 to open DevTools)

---

## Authentication Tests

### Test 1: Sign Up - Valid Data

**Steps:**
1. Click "Get Started" on landing page
2. Enter valid email: `testuser@example.com`
3. Enter password: `password123` (6+ characters)
4. Confirm password: `password123`
5. Click "Create Account"

**Expected:**
- ✅ Success message shows
- ✅ Redirects to login page after 1.5 seconds
- ✅ Email and password saved to localStorage

**Verify in DevTools:**
```javascript
// In Browser Console (F12)
JSON.parse(localStorage.getItem('netflix_users'))
// Should show your new user
```

### Test 2: Sign Up - Invalid Email

**Steps:**
1. Go to Sign Up page
2. Enter invalid email: `notanemail`
3. Enter password: `password123`
4. Click "Create Account"

**Expected:**
- ❌ Error message: "Please enter a valid email address"
- ❌ Form doesn't submit
- ❌ User not saved

### Test 3: Sign Up - Weak Password

**Steps:**
1. Enter email: `test@example.com`
2. Enter password: `12345` (less than 6 chars)
3. Confirm: `12345`
4. Click "Create Account"

**Expected:**
- ❌ Error message: "Password must be at least 6 characters long"
- ❌ Form doesn't submit

### Test 4: Sign Up - Passwords Don't Match

**Steps:**
1. Enter email: `test@example.com`
2. Enter password: `password123`
3. Confirm password: `password456` (different)
4. Click "Create Account"

**Expected:**
- ❌ Error message: "Passwords do not match"
- ❌ Form doesn't submit

### Test 5: Sign Up - Email Already Registered

**Steps:**
1. Create account 1: `test@example.com` / `password123`
2. Try to create account 2 with same email
3. Use different password: `password456`

**Expected:**
- ❌ Error message: "Email already registered"
- ❌ Second account not created

### Test 6: Login - Valid Credentials

**Steps:**
1. Go to Login page
2. Enter email: `demo@example.com` (demo account)
3. Enter password: `123456`
4. Click "Sign In"

**Expected:**
- ✅ Success message: "Login successful!"
- ✅ Redirects to home/dashboard page
- ✅ Session created in localStorage

**Verify:**
```javascript
JSON.parse(localStorage.getItem('netflix_session'))
// Should show: userId, email, loggedInAt, token
```

### Test 7: Login - Invalid Password

**Steps:**
1. Enter email: `demo@example.com`
2. Enter password: `wrongpassword`
3. Click "Sign In"

**Expected:**
- ❌ Error message: "Invalid email or password"
- ❌ Stays on login page
- ❌ No session created

### Test 8: Login - Invalid Email

**Steps:**
1. Enter email: `nonexistent@example.com`
2. Enter password: `123456`
3. Click "Sign In"

**Expected:**
- ❌ Error message: "Invalid email or password"
- ❌ Stays on login page

### Test 9: Login - Empty Fields

**Steps:**
1. Leave email empty, enter password
2. Click "Sign In"

**Expected:**
- ❌ Error message: "Email is required"

**Then:**
1. Enter email, leave password empty
2. Click "Sign In"

**Expected:**
- ❌ Error message: "Password is required"

---

## Route Protection Tests

### Test 10: Accessing Home Without Login

**Steps:**
1. Click back or manually go to `localhost:5173/home`
2. Don't log in first

**Expected:**
- 🔒 Redirects to login page
- 🔒 Cannot access home without logging in

### Test 11: Accessing Login After Login

**Steps:**
1. Log in with demo account
2. Manually navigate to `localhost:5173/login`

**Expected:**
- 🔒 Redirects to home page
- 🔒 Cannot access login page while logged in

### Test 12: Accessing Sign Up After Login

**Steps:**
1. Log in with demo account
2. Manually navigate to `localhost:5173/signup`

**Expected:**
- 🔒 Redirects to home page
- 🔒 Cannot access signup page while logged in

---

## Movie Display Tests

### Test 13: Home Page Loads Movies

**Steps:**
1. Log in successfully
2. Navigate to home page

**Expected:**
- ✅ 4 movie categories visible:
  - Trending Now
  - Action Movies
  - Comedy
  - Drama
- ✅ Each category shows 8 movies
- ✅ Movie cards display:
  - Poster image
  - Movie title
  - Release year
- ✅ Loading spinner shows briefly while fetching

### Test 14: Movie Card Hover Effects

**Steps:**
1. Hover over a movie card's poster

**Expected:**
- ✅ Card zooms/scales up smoothly
- ✅ Dark overlay appears on image
- ✅ Shows additional info:
  - IMDb rating (if available)
  - Movie title and year
  - Details button

### Test 15: Horizontal Scroll Navigation

**Steps:**
1. Look at a movie row
2. Click left or right arrow button

**Expected:**
- ✅ Row scrolls smoothly in that direction
- ✅ Shows new movies
- ✅ Arrow buttons only visible on hover (desktop)
- ✅ On mobile: Row scrollable by swiping

---

## Search Tests

### Test 16: Search - Valid Movie

**Steps:**
1. Click search icon in navbar
2. Type: `batman`
3. Press Enter or wait

**Expected:**
- ✅ Search box appears with cursor
- ✅ Movies matching "batman" appear under "Search Results"
- ✅ Results show all Batman movies found
- ✅ Loading spinner shows during fetch

### Test 17: Search - Exact Title Match

**Steps:**
1. Search for: `Titanic`

**Expected:**
- ✅ Titanic movie appears in results
- ✅ Poster shows correct movie
- ✅ Year shows 1997

### Test 18: Search - No Results

**Steps:**
1. Search for: `xyzabc123nonexistent`

**Expected:**
- ⚠️ Error message: "No movies found. Try a different search."
- ⚠️ Search results section is empty
- ⚠️ Other movie categories still visible

### Test 19: Search - Case Insensitive

**Steps:**
1. Search for: `AVATAR`
2. Then search for: `avatar`
3. Then search for: `Avatar`

**Expected:**
- ✅ All return same results (case insensitive)
- ✅ Avatar movie shown in all cases

### Test 20: Search Results Override Categories

**Steps:**
1. Have search results visible
2. Scroll down

**Expected:**
- ✅ Search results at top
- ✅ Trending/Action/Comedy/Drama rows below
- ✅ Original categories still loaded

---

## Movie Details Tests

### Test 21: Click Movie Card - Opens Modal

**Steps:**
1. Click on any movie card (from any row)

**Expected:**
- ✅ Modal/popup opens
- ✅ Smooth fade-in animation
- ✅ Shows full movie details

### Test 22: Movie Details Content

**Expected modal to show:**
- ✅ Movie poster image
- ✅ Title (larger, bold)
- ✅ IMDb rating (if available)
- ✅ Release year
- ✅ Duration/runtime
- ✅ Genre
- ✅ Language
- ✅ Full plot/description
- ✅ Cast names
- ✅ Director name

### Test 23: Close Modal - Multiple Ways

**Methods:**
1. Click "Close" button
2. Click X button (top right)
3. Click outside modal

**Expected:**
- ✅ Modal closes with fade-out animation
- ✅ All methods work
- ✅ Returns to home page smoothly

### Test 24: Modal Scrolling

**Steps:**
1. Open movie details modal
2. If content is long, scroll down

**Expected:**
- ✅ Modal content scrolls smoothly
- ✅ scrollbar visible if needed
- ✅ All details accessible

### Test 25: Image Fallback

**Steps:**
1. Find a movie with missing poster
2. Open details modal

**Expected:**
- ✅ Shows placeholder with movie info
- ✅ No broken image icon
- ✅ Movie title and year visible in placeholder

---

## Logout Tests

### Test 26: Logout Button

**Steps:**
1. Login to home page
2. Click "Logout" button in navbar

**Expected:**
- ✅ Session removed from localStorage
- ✅ Redirects to login page
- ✅ Cannot access home without logging in again

**Verify:**
```javascript
localStorage.getItem('netflix_session') // Should be null
```

### Test 27: Cannot Access Home After Logout

**Steps:**
1. After logging out
2. Manually navigate to `localhost:5173/home`

**Expected:**
- 🔒 Redirects to login page
- 🔒 Must log in again to access

---

## Responsive Design Tests

### Test 28: Mobile View (< 640px)

**Steps:**
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select iPhone 12 (390x844)

**Expected:**
- ✅ Layout adapts to mobile
- ✅ Navbar shows hamburger menu instead of full menu
- ✅ Movie cards full-width or stack properly
- ✅ Text remains readable
- ✅ Buttons clickable and large enough
- ✅ No horizontal scrolling on main content

### Test 29: Tablet View (640px - 1024px)

**Steps:**
1. Select iPad (768x1024) in DevTools

**Expected:**
- ✅ 2-column layout for some elements
- ✅ Movie rows still scrollable horizontally
- ✅ Navbar shows both desktop and mobile elements appropriately
- ✅ Form fields properly sized

### Test 30: Desktop View (> 1024px)

**Steps:**
1. Resize to full desktop (1920+)

**Expected:**
- ✅ Full layout with all features
- ✅ Movie cards show 4-6 per row
- ✅ Smooth animations
- ✅ Hover effects functional

---

## Performance Tests

### Test 31: Page Load Time

**Steps:**
1. Open DevTools → Network tab
2. Refresh page
3. Check load time

**Expected:**
- ⏱️ Initial load < 3 seconds (with good internet)
- ⏱️ Movies load < 5 seconds
- ⏱️ Search results < 2 seconds

### Test 32: No Console Errors

**Steps:**
1. Open DevTools (F12)
2. Go to Console tab
3. Perform all actions (login, search, click movies)

**Expected:**
- ✅ No red errors in console
- ✅ Only warnings (if any) for deprecated libraries
- ✅ Clean console after all interactions

### Test 33: Memory Usage

**Steps:**
1. DevTools → Performance tab
2. Perform rapid searches and movies clicks
3. Check memory graph

**Expected:**
- 📊 Steady memory usage
- 📊 No continuous increase (memory leak)
- 📊 Returns to baseline after closing modals

---

## Data Persistence Tests

### Test 34: localStorage Persistence

**Steps:**
1. Sign up new account
2. Login
3. Close browser completely
4. Reopen, go to login page
5. Try to login with previous credentials

**Expected:**
- ✅ Data persists in localStorage
- ✅ Previous account still registered
- ✅ Can log in again

### Test 35: Session Persistence

**Steps:**
1. Login to account
2. Refresh page (Ctrl+R)

**Expected:**
- ✅ Still logged in after refresh
- ✅ Home page loads directly
- ✅ No need to login again until logout

### Test 36: Clear All Data

**Steps:**
1. Open DevTools → Application
2. Clear localStorage
3. Refresh page

**Expected:**
- 🧹 All users removed
- 🧹 Session cleared
- 🧹 Redirect to login
- 🧹 Must create new account

---

## Browser Compatibility Tests

Test these browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

**Expected in all:**
- ✅ All features work
- ✅ Styling looks correct
- ✅ No console errors
- ✅ Responsive design works

---

## Summary Checklist

- [ ] All 36 tests passed
- [ ] No console errors
- [ ] Clean localStorage data only
- [ ] All features work as described
- [ ] Responsive on mobile/tablet/desktop
- [ ] Smooth animations
- [ ] Fast load times

**Congratulations!** Your Netflix Clone is production-ready! 🎉

---

## Bug Reporting

If you find any issues:
1. Note what you were doing
2. Check browser console (F12) for errors
3. Try clearing cache and refreshing
4. Report with:
   - Browser version
   - What steps reproduce the bug
   - Console error messages
