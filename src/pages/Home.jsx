import { useState, useEffect, useCallback } from 'react';
import { AlertCircle } from 'lucide-react';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import {
  searchMovies,
  getTrendingMovies,
  getActionMovies,
  getComedyMovies,
  getDramaMovies
} from '../services/omdb';

const Home = ({ onSearch, searchQuery }) => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Movie categories
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [dramaMovies, setDramaMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  // Loading states
  const [loadingTrending, setLoadingTrending] = useState(true);
  const [loadingAction, setLoadingAction] = useState(true);
  const [loadingComedy, setLoadingComedy] = useState(true);
  const [loadingDrama, setLoadingDrama] = useState(true);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // Error states
  const [error, setError] = useState('');
  const [searchError, setSearchError] = useState('');

  // Initial load of categories
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setError('');

        // Load all categories in parallel
        const [trending, action, comedy, drama] = await Promise.all([
          getTrendingMovies(),
          getActionMovies(),
          getComedyMovies(),
          getDramaMovies()
        ]);

        // Extract movie arrays
        setTrendingMovies(trending.Search?.slice(0, 8) || []);
        setActionMovies(action.Search?.slice(0, 8) || []);
        setComedyMovies(comedy.Search?.slice(0, 8) || []);
        setDramaMovies(drama.Search?.slice(0, 8) || []);

        setLoadingTrending(false);
        setLoadingAction(false);
        setLoadingComedy(false);
        setLoadingDrama(false);
      } catch (err) {
        setError('Failed to load movies. Please refresh the page.');
        setLoadingTrending(false);
        setLoadingAction(false);
        setLoadingComedy(false);
        setLoadingDrama(false);
      }
    };

    loadMovies();
  }, []);

  // Handle search query changes
  useEffect(() => {
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  }, [searchQuery]);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchError('');
      return;
    }

    setLoadingSearch(true);
    setSearchError('');

    try {
      const results = await searchMovies(query);
      if (results.Search) {
        setSearchResults(results.Search);
      } else {
        setSearchResults([]);
        setSearchError('No movies found. Try a different search.');
      }
    } catch (err) {
      setSearchError('Error searching movies. Please try again.');
    } finally {
      setLoadingSearch(false);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedMovie(null), 300);
  };

  return (
    <div className="min-h-screen bg-netflix-black pt-20">
      {/* Hero Section */}
      <div className="w-full h-80 sm:h-96 relative bg-gradient-to-b from-netflix-red via-netflix-black to-netflix-black flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 animate-slideInLeft">
            Welcome to <span className="text-netflix-red">Netflix</span>
          </h1>
          <p className="text-lg sm:text-xl text-netflix-lightGray">
            Explore thousands of movies from OMDB database
          </p>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mx-4 sm:mx-8 mt-8 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg flex items-start space-x-3">
          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
          <span className="text-red-400">{error}</span>
        </div>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <MovieRow
          title="Search Results"
          movies={searchResults}
          onMovieClick={handleMovieClick}
          isLoading={loadingSearch}
        />
      )}

      {/* Search Error */}
      {searchError && (
        <div className="mx-4 sm:mx-8 mt-8 p-4 bg-yellow-500 bg-opacity-20 border border-yellow-500 rounded-lg flex items-start space-x-3">
          <AlertCircle className="text-yellow-500 flex-shrink-0 mt-0.5" size={20} />
          <span className="text-yellow-400">{searchError}</span>
        </div>
      )}

      {/* Movie Rows */}
      <div>
        <MovieRow
          title="🔥 Trending Now"
          movies={trendingMovies}
          onMovieClick={handleMovieClick}
          isLoading={loadingTrending}
        />

        <MovieRow
          title="🎬 Action Movies"
          movies={actionMovies}
          onMovieClick={handleMovieClick}
          isLoading={loadingAction}
        />

        <MovieRow
          title="😂 Comedy"
          movies={comedyMovies}
          onMovieClick={handleMovieClick}
          isLoading={loadingComedy}
        />

        <MovieRow
          title="🎭 Drama"
          movies={dramaMovies}
          onMovieClick={handleMovieClick}
          isLoading={loadingDrama}
        />
      </div>

      {/* Empty State */}
      {(!trendingMovies.length &&
        !actionMovies.length &&
        !comedyMovies.length &&
        !dramaMovies.length &&
        !loadingTrending &&
        !loadingAction &&
        !loadingComedy &&
        !loadingDrama) && (
        <div className="text-center py-20 px-4">
          <p className="text-netflix-lightGray text-lg">
            No movies available. Please try again later.
          </p>
        </div>
      )}

      {/* Movie Details Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />

      {/* Spacer */}
      <div className="h-20"></div>
    </div>
  );
};

export default Home;
