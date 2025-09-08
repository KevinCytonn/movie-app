import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path'
import authRoutes from './routes/auth.js';
import movieRoutes from './routes/movies.js';
import tmdbRoutes from './routes/tmdb.js';

dotenv.config({ path: './server/.env' });


console.log('my db bro',process.env.DB_USER)
console.log('my db bro',process.env.DB_PASSWORD)

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/tmdb', tmdbRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});