import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, LogOut, Menu, X } from 'lucide-react';
import { logout } from '../utils/auth';

const Navbar = ({ onSearch }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  // Hide navbar on landing, login, signup pages
  const hideNavbar = ['/login', '/signup', '/'].includes(location.pathname);

  if (hideNavbar) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black to-transparent">
      <div className="px-4 sm:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-netflix-red rounded-md flex items-center justify-center font-bold text-white">
            N
          </div>
          <span className="text-netflix-red font-bold text-2xl hidden sm:inline">Netflix</span>
        </div>

        {/* Desktop Search and Actions */}
        <div className="hidden sm:flex items-center space-x-6">
          {searchOpen ? (
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-netflix-black text-white px-4 py-2 rounded-md border border-netflix-red focus:outline-none focus:ring-2 focus:ring-netflix-red"
                autoFocus
              />
              <button
                type="submit"
                className="ml-2 text-netflix-red hover:text-red-600"
              >
                <Search size={20} />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white hover:text-netflix-red transition"
            >
              <Search size={24} />
            </button>
          )}

          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-netflix-red hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
          >
            <LogOut size={18} />
            <span className="hidden md:inline">Logout</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="sm:hidden text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-netflix-black border-t border-netflix-gray px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-netflix-darkGray text-white px-4 py-2 rounded-md border border-netflix-gray focus:outline-none focus:ring-2 focus:ring-netflix-red"
            />
            <button
              type="submit"
              className="ml-2 text-netflix-red hover:text-red-600"
            >
              <Search size={20} />
            </button>
          </form>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-netflix-red hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
