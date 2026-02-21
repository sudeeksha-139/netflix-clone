// User management utilities
const USERS_STORAGE_KEY = 'netflix_users';
const SESSION_STORAGE_KEY = 'netflix_session';

export const signUp = (email, password) => {
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, message: 'Please enter a valid email address' };
  }

  // Validate password length
  if (password.length < 6) {
    return { success: false, message: 'Password must be at least 6 characters long' };
  }

  // Check if user already exists
  const users = getAllUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, message: 'Email already registered' };
  }

  // Create new user
  const newUser = {
    id: Date.now(),
    email,
    password, // In production, use hashed passwords
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  return { success: true, message: 'Sign up successful! Please login.' };
};

export const login = (email, password) => {
  const users = getAllUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }

  // Create session
  const session = {
    userId: user.id,
    email: user.email,
    loggedInAt: new Date().toISOString(),
    token: 'netflix_' + Date.now() // Simple token
  };

  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  return { success: true, message: 'Login successful!' };
};

export const logout = () => {
  localStorage.removeItem(SESSION_STORAGE_KEY);
};

export const isLoggedIn = () => {
  const session = localStorage.getItem(SESSION_STORAGE_KEY);
  return !!session;
};

export const getSession = () => {
  const session = localStorage.getItem(SESSION_STORAGE_KEY);
  return session ? JSON.parse(session) : null;
};

export const getAllUsers = () => {
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  return users ? JSON.parse(users) : [];
};

export const getUserByEmail = (email) => {
  const users = getAllUsers();
  return users.find(u => u.email === email);
};
