import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import pool from './config/db.js';
import articleRoutes from './routes/articleRoutes.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    message: 'Book Journal API is running!',
    status: 'success'
  });
});

app.get('/api/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS current_time');

    res.json({
      message: 'PostgreSQL connected successfully!',
      databaseTime: result.rows[0].current_time
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      message: 'Database connection failed.'
    });
  }
});

// Article API
app.use('/api/articles', articleRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});