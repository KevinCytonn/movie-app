import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// Search movies
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    const response = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: {
        api_key: TMDB_API_KEY,
        query: query
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('TMDB search error:', error);
    res.status(500).json({ message: 'Failed to search movies' });
  }
});

// Get popular movies
router.get('/popular', async (req, res) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
      params: {
        api_key: TMDB_API_KEY
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('TMDB popular error:', error);
    res.status(500).json({ message: 'Failed to get popular movies' });
  }
});

// Get trending movies
router.get('/trending', async (req, res) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/trending/movie/week`, {
      params: {
        api_key: TMDB_API_KEY
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('TMDB trending error:', error);
    res.status(500).json({ message: 'Failed to get trending movies' });
  }
});

// Get movie details
router.get('/movie/:id', async (req, res) => {
  console.log('movieId',req.params.id)
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${req.params.id}`, {
      params: {
        api_key: TMDB_API_KEY
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error('TMDB movie details error:', error);
    res.status(500).json({ message: 'Failed to get movie details' });
  }
});
// Get movie trailer
router.get('/movie/:id/trailer', async (req, res) => {
  console.log('Fetching trailer for movie ID:', req.params.id)
  
  try {
    // Fetch all videos for the movie
    const response = await axios.get(`${TMDB_BASE_URL}/movie/${req.params.id}/videos`, {
      params: {
        api_key: TMDB_API_KEY,
        language: 'en-US'
      }
    });

    // Find the official trailer
    const officialTrailer = response.data.results.find(video => 
      video.type === 'Trailer' && 
      video.official === true && 
      video.site === 'YouTube'
    );

    // If no official trailer, get any trailer
    const anyTrailer = response.data.results.find(video => 
      video.type === 'Trailer' && 
      video.site === 'YouTube'
    );

    // If no trailer at all, get the first video
    const firstVideo = response.data.results[0];

    // Return the best available option
    const trailer = officialTrailer || anyTrailer || firstVideo;

    if (!trailer) {
      return res.status(404).json({ message: 'No trailer found for this movie' });
    }

    res.json({
      trailer,
      youtubeUrl: `https://www.youtube.com/embed/${trailer.key}`,
      youtubeWatchUrl: `https://www.youtube.com/watch?v=${trailer.key}`
    });

  } catch (error) {
    console.error('TMDB trailer fetch error:', error);
    res.status(500).json({ message: 'Failed to get movie trailer' });
  }
});

export default router;