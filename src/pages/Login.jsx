import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { login } from '../utils/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!password.trim()) {
      setError('Password is required');
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const result = login(email, password);
      setLoading(false);

      if (result.success) {
        setSuccess(result.message);
        setEmail('');
        setPassword('');
        setTimeout(() => {
          navigate('/home');
        }, 1000);
      } else {
        setError(result.message);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-netflix-black flex flex-col items-center justify-center px-4 py-12">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-netflix-red via-netflix-black to-netflix-black opacity-30 pointer-events-none"></div>

      {/* Logo */}
      <div className="relative z-10 flex items-center space-x-2 mb-12">
        <div className="w-12 h-12 bg-netflix-red rounded-lg flex items-center justify-center font-bold text-white text-2xl">
          N
        </div>
        <span className="text-netflix-red font-bold text-3xl">Netflix</span>
      </div>

      {/* Login Card */}
      <div className="relative z-10 bg-netflix-darkGray border border-netflix-gray rounded-lg p-8 w-full max-w-md shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-netflix-lightGray mb-8">Sign in to your account</p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg flex items-start space-x-3">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
            <span className="text-red-400">{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg flex items-start space-x-3">
            <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
            <span className="text-green-400">{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label className="block text-white font-semibold mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 text-netflix-lightGray" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-netflix-black text-white pl-10 pr-4 py-3 rounded-lg border border-netflix-gray focus:border-netflix-red focus:ring-2 focus:ring-netflix-red outline-none transition"
              />
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-white font-semibold mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-netflix-lightGray" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-netflix-black text-white pl-10 pr-4 py-3 rounded-lg border border-netflix-gray focus:border-netflix-red focus:ring-2 focus:ring-netflix-red outline-none transition"
              />
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-netflix-gray bg-netflix-black accent-netflix-red cursor-pointer"
              />
              <span className="text-netflix-lightGray text-sm">Remember me</span>
            </label>
            <a href="#" className="text-netflix-red hover:text-red-400 text-sm transition">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-netflix-red hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="spinner-small"></div>
                <span>Signing In...</span>
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center space-x-4 my-6">
          <div className="flex-1 h-px bg-netflix-gray"></div>
          <span className="text-netflix-lightGray text-sm">New to Netflix?</span>
          <div className="flex-1 h-px bg-netflix-gray"></div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center text-netflix-lightGray">
          <Link to="/signup" className="text-netflix-red hover:text-red-400 font-semibold transition">
            Create an account
          </Link>
        </p>
      </div>

      {/* Demo Credentials */}
      <div className="relative z-10 bg-netflix-darkGray border border-netflix-gray rounded-lg p-6 w-full max-w-md mt-8">
        <p className="text-netflix-lightGray text-sm mb-3 font-semibold">Demo Credentials:</p>
        <p className="text-white text-sm mb-2">
          <span className="font-semibold">Email:</span> demo@example.com
        </p>
        <p className="text-white text-sm mb-3">
          <span className="font-semibold">Password:</span> 123456
        </p>
        <p className="text-netflix-lightGray text-xs">
          👉 Sign up first to create your own account, or use demo credentials to test the app
        </p>
      </div>

      {/* Footer Text */}
      <p className="relative z-10 text-netflix-lightGray text-sm text-center mt-12 max-w-md">
        Your privacy and security are important to us
      </p>
    </div>
  );
};

export default Login;
