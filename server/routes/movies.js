import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all movies
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM movies ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get movie by ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Get movie error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add movie (Admin only)
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const {
      tmdbId,
      title,
      overview,
      posterPath,
      backdropPath,
      releaseDate,
      genreIds,
      voteAverage,
      voteCount,
      videoUrl
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO movies 
       (tmdb_id, title, overview, poster_path, backdrop_path, release_date, genre_ids, vote_average, vote_count, video_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [tmdbId, title, overview, posterPath, backdropPath, releaseDate, JSON.stringify(genreIds), voteAverage, voteCount, videoUrl]
    );

    res.status(201).json({ message: 'Movie added successfully', id: result.insertId });
  } catch (error) {
    console.error('Add movie error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete movie (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM movies WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    console.error('Delete movie error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add to favorites
router.post('/:id/favorite', authenticateToken, async (req, res) => {
  try {
    await pool.execute(
      'INSERT IGNORE INTO user_favorites (user_id, movie_id) VALUES (?, ?)',
      [req.user.id, req.params.id]
    );
    res.json({ message: 'Added to favorites' });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove from favorites
router.delete('/:id/favorite', authenticateToken, async (req, res) => {
  try {
    await pool.execute(
      'DELETE FROM user_favorites WHERE user_id = ? AND movie_id = ?',
      [req.user.id, req.params.id]
    );
    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user favorites
router.get('/favorites/user', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT m.* FROM movies m 
      JOIN user_favorites uf ON m.id = uf.movie_id 
      WHERE uf.user_id = ?
    `, [req.user.id]);
    res.json(rows);
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;