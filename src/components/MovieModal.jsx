import { useEffect, useState } from 'react';
import { X, Star, Calendar, Clock, Users, Globe } from 'lucide-react';
import { getMovieDetails } from '../services/omdb';

const MovieModal = ({ movie, isOpen, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && movie) {
      setLoading(true);
      getMovieDetails(movie.imdbID).then((data) => {
        setDetails(data);
        setLoading(false);
      });
    }
  }, [isOpen, movie]);

  if (!isOpen || !movie) return null;

  const posterUrl = details?.Poster && details.Poster !== 'N/A' ? details.Poster : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75 backdrop-blur-sm">
      <div className="bg-netflix-black rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-netflix-red hover:bg-red-700 text-white p-2 rounded-full transition"
        >
          <X size={24} />
        </button>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="spinner"></div>
          </div>
        ) : (
          <>
            {/* Poster */}
            {posterUrl && (
              <div className="w-full h-80 sm:h-96 relative overflow-hidden rounded-t-lg">
                <img
                  src={posterUrl}
                  alt={details?.Title || movie?.Title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-netflix-black to-transparent"></div>
              </div>
            )}

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Title and Rating */}
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                  {details?.Title || movie?.Title}
                </h2>

                {details?.imdbRating && details.imdbRating !== 'N/A' && (
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1 bg-netflix-red rounded px-3 py-1">
                      <Star size={16} className="fill-white text-white" />
                      <span className="text-white font-bold">{details.imdbRating}/10</span>
                    </div>
                    {details?.imdbVotes && details.imdbVotes !== 'N/A' && (
                      <span className="text-netflix-lightGray text-sm">
                        {details.imdbVotes} votes
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details?.Year && details.Year !== 'N/A' && (
                  <div className="flex items-start space-x-3">
                    <Calendar className="text-netflix-red flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-netflix-lightGray text-sm">Release Year</p>
                      <p className="text-white font-semibold">{details?.Year}</p>
                    </div>
                  </div>
                )}

                {details?.Runtime && details.Runtime !== 'N/A' && (
                  <div className="flex items-start space-x-3">
                    <Clock className="text-netflix-red flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-netflix-lightGray text-sm">Duration</p>
                      <p className="text-white font-semibold">{details?.Runtime}</p>
                    </div>
                  </div>
                )}

                {details?.Genre && details.Genre !== 'N/A' && (
                  <div className="flex items-start space-x-3">
                    <span className="text-netflix-red font-bold">G</span>
                    <div>
                      <p className="text-netflix-lightGray text-sm">Genre</p>
                      <p className="text-white font-semibold">{details?.Genre}</p>
                    </div>
                  </div>
                )}

                {details?.Language && details.Language !== 'N/A' && (
                  <div className="flex items-start space-x-3">
                    <Globe className="text-netflix-red flex-shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-netflix-lightGray text-sm">Language</p>
                      <p className="text-white font-semibold">{details?.Language}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Plot */}
              {details?.Plot && details.Plot !== 'N/A' && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Plot</h3>
                  <p className="text-netflix-lightGray leading-relaxed">
                    {details?.Plot}
                  </p>
                </div>
              )}

              {/* Cast */}
              {details?.Actors && details.Actors !== 'N/A' && (
                <div>
                  <div className="flex items-start space-x-3">
                    <Users className="text-netflix-red flex-shrink-0 mt-1" size={20} />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2">Cast</h3>
                      <p className="text-netflix-lightGray">
                        {details?.Actors}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Director */}
              {details?.Director && details.Director !== 'N/A' && (
                <div>
                  <p className="text-netflix-lightGray text-sm mb-1">Director</p>
                  <p className="text-white font-semibold">{details?.Director}</p>
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-full bg-netflix-red hover:bg-red-700 text-white font-bold py-3 rounded-lg transition"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
