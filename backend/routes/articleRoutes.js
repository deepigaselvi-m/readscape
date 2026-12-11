import express from 'express';

import {
  getPublishedArticles,
  getAllArticles,
  getPublishedArticleById,
  createArticle,
  updateArticle,
  deleteArticle
} from '../controllers/articleController.js';

const router = express.Router();

// Admin routes
router.get('/admin/all', getAllArticles);
router.post('/', createArticle);
router.put('/:id', updateArticle);
router.delete('/:id', deleteArticle);

// Public routes
router.get('/', getPublishedArticles);
router.get('/:id', getPublishedArticleById);

export default router;