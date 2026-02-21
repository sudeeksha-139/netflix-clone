import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { signUp } from '../utils/auth';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const result = signUp(email, password);
      setLoading(false);

      if (result.success) {
        setSuccess(result.message);
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          navigate('/login');
        }, 1500);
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

      {/* Sign Up Card */}
      <div className="relative z-10 bg-netflix-darkGray border border-netflix-gray rounded-lg p-8 w-full max-w-md shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
        <p className="text-netflix-lightGray mb-8">Sign up to start watching</p>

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
            <p className="text-netflix-lightGray text-sm mb-2">Minimum 6 characters</p>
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

          {/* Confirm Password Input */}
          <div>
            <label className="block text-white font-semibold mb-2">Confirm Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 text-netflix-lightGray" size={20} />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full bg-netflix-black text-white pl-10 pr-4 py-3 rounded-lg border border-netflix-gray focus:border-netflix-red focus:ring-2 focus:ring-netflix-red outline-none transition"
              />
            </div>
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
                <span>Creating Account...</span>
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center space-x-4 my-6">
          <div className="flex-1 h-px bg-netflix-gray"></div>
          <span className="text-netflix-lightGray text-sm">Or</span>
          <div className="flex-1 h-px bg-netflix-gray"></div>
        </div>

        {/* Login Link */}
        <p className="text-center text-netflix-lightGray">
          Already have an account?{' '}
          <Link to="/login" className="text-netflix-red hover:text-red-400 font-semibold transition">
            Sign In
          </Link>
        </p>
      </div>

      {/* Footer Text */}
      <p className="relative z-10 text-netflix-lightGray text-sm text-center mt-12 max-w-md">
        By signing up, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
};

export default SignUp;
