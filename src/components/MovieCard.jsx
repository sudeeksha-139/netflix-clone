import { useState } from 'react';
import { Star, Play } from 'lucide-react';

const MovieCard = ({ movie, onCardClick }) => {
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (onCardClick) {
      onCardClick(movie);
    }
  };

  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <div
      onClick={handleClick}
      className="movie-card group relative flex-shrink-0 w-full sm:w-56 h-80 sm:h-72 rounded-lg overflow-hidden cursor-pointer bg-netflix-darkGray"
    >
      {/* Movie Poster */}
      {posterUrl && !imageError ? (
        <img
          src={posterUrl}
          alt={movie.Title}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-netflix-gray flex items-center justify-center">
          <div className="text-center">
            <p className="text-white text-sm px-4">{movie.Title}</p>
            <p className="text-netflix-lightGray text-xs mt-2">{movie.Year}</p>
          </div>
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
        {/* Rating */}
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <div className="flex items-center space-x-1 mb-3">
            <Star size={16} className="text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold text-white">{movie.imdbRating}</span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">
          {movie.Title}
        </h3>

        {/* Year and Type */}
        <p className="text-netflix-lightGray text-xs mb-3">
          {movie.Year} • {movie.Type}
        </p>

        {/* Play Button */}
        <button className="flex items-center justify-center space-x-2 bg-netflix-red hover:bg-red-700 text-white w-full py-2 rounded transition font-semibold">
          <Play size={16} />
          <span>Details</span>
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
