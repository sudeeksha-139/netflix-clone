import { useNavigate } from 'react-router-dom';
import { Play, Info } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-netflix-black text-white overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-netflix-red via-netflix-black to-netflix-black opacity-50"></div>

      {/* Header */}
      <header className="relative z-10 px-4 sm:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-netflix-red rounded-md flex items-center justify-center font-bold text-white text-xl">
            N
          </div>
          <span className="text-netflix-red font-bold text-3xl hidden sm:inline">Netflix</span>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 border-2 border-white text-white hover:bg-white hover:text-black transition rounded-lg font-semibold"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="px-6 py-2 bg-netflix-red text-white hover:bg-red-700 transition rounded-lg font-semibold"
          >
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 h-[calc(100vh-120px)] flex items-center justify-center px-4 text-center">
        <div className="animate-slideInLeft space-y-8 max-w-4xl">
          {/* Logo/Branding */}
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-bold mb-4">
              <span className="text-netflix-red">Netflix</span> Clone
            </h1>
            <p className="text-xl sm:text-2xl text-netflix-lightGray mb-8">
              Unlimited movies, TV shows, and more
            </p>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-netflix-lightGray max-w-2xl mx-auto leading-relaxed">
            Discover thousands of movies and shows with professional streaming interface. Browse, search, and explore movie details using OMDB database.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8">
            <div className="space-y-2">
              <div className="text-netflix-red text-3xl font-bold">📱</div>
              <h3 className="text-white font-bold">Responsive Design</h3>
              <p className="text-netflix-lightGray text-sm">Works on mobile, tablet, and desktop</p>
            </div>
            <div className="space-y-2">
              <div className="text-netflix-red text-3xl font-bold">🔍</div>
              <h3 className="text-white font-bold">Smart Search</h3>
              <p className="text-netflix-lightGray text-sm">Find movies by title instantly</p>
            </div>
            <div className="space-y-2">
              <div className="text-netflix-red text-3xl font-bold">🎬</div>
              <h3 className="text-white font-bold">Rich Details</h3>
              <p className="text-netflix-lightGray text-sm">Full movie information and ratings</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button
              onClick={() => navigate('/signup')}
              className="flex items-center justify-center space-x-2 bg-netflix-red hover:bg-red-700 text-white text-lg font-bold py-4 px-12 rounded-lg transition transform hover:scale-105"
            >
              <Play size={28} fill="white" />
              <span>Get Started</span>
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center justify-center space-x-2 border-2 border-netflix-red text-netflix-red hover:bg-netflix-red hover:text-white text-lg font-bold py-4 px-12 rounded-lg transition"
            >
              <Info size={28} />
              <span>Sign In</span>
            </button>
          </div>
        </div>
      </main>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-netflix-red opacity-10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-netflix-red opacity-5 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default Landing;
