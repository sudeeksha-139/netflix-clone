import axios from 'axios';

const OMDB_API_KEY = '7c3856a1';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

const omdbAPI = axios.create({
  baseURL: OMDB_BASE_URL,
});

// Search movies by title
export const searchMovies = async (title) => {
  try {
    const response = await omdbAPI.get('', {
      params: {
        apikey: OMDB_API_KEY,
        s: title,
        type: 'movie',
        page: 1,
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    return { Search: [], totalResults: 0 };
  }
};

// Get movie details by IMDb ID
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await omdbAPI.get('', {
      params: {
        apikey: OMDB_API_KEY,
        i: imdbID,
        plot: 'full',
        type: 'movie',
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Get popular movies by searching common titles
export const getPopularMovies = async () => {
  try {
    const titles = ['trending', 'popular', 'action', 'comedy', 'drama'];
    const results = [];
    
    for (let title of titles) {
      const response = await omdbAPI.get('', {
        params: {
          apikey: OMDB_API_KEY,
          s: title,
          type: 'movie',
          page: 1,
        }
      });
      if (response.data.Search) {
        results.push({
          category: title.charAt(0).toUpperCase() + title.slice(1),
          movies: response.data.Search.slice(0, 8)
        });
      }
    }
    return results;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
};

// Get trending movies
export const getTrendingMovies = async () => {
  return searchMovies('movie');
};

// Get action movies
export const getActionMovies = async () => {
  return searchMovies('action');
};

// Get comedy movies
export const getComedyMovies = async () => {
  return searchMovies('comedy');
};

// Get drama movies
export const getDramaMovies = async () => {
  return searchMovies('drama');
};

export default omdbAPI;
