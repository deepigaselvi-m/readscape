import pool from '../config/db.js';

// Convert PostgreSQL column names to JavaScript property names
function formatArticle(row) {
  return {
    id: row.id,
    title: row.title,
    bookTitle: row.book_title,
    author: row.author,
    category: row.category,
    description: row.description,
    image: row.image,
    rating: row.rating,
    content: row.content,
    status: row.status,
    date: row.created_at,
    updatedAt: row.updated_at
  };
}

// GET all published articles
export const getPublishedArticles = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM articles
       WHERE status = 'published'
       ORDER BY created_at DESC`
    );

    res.json(result.rows.map(formatArticle));

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to fetch articles.' });
  }
};

// GET all articles for the admin dashboard
export const getAllArticles = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM articles
       ORDER BY created_at DESC`
    );

    res.json(result.rows.map(formatArticle));

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to fetch articles.' });
  }
};

// GET one published article
export const getPublishedArticleById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM articles
       WHERE id = $1 AND status = 'published'`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    res.json(formatArticle(result.rows[0]));

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to fetch article.' });
  }
};

// CREATE an article
export const createArticle = async (req, res) => {
  try {
    const {
      title,
      bookTitle,
      author,
      category,
      description,
      image,
      rating,
      content,
      status
    } = req.body;

    if (!title?.trim() || !bookTitle?.trim() ||
        !author?.trim() || !category?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: 'Please provide the required article details.'
      });
    }

    const articleStatus = status === 'published'
      ? 'published'
      : 'draft';

    const result = await pool.query(
      `INSERT INTO articles
       (title, book_title, author, category, description,
        image, rating, content, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        title.trim(),
        bookTitle.trim(),
        author.trim(),
        category.trim(),
        description || '',
        image || '',
        rating || 5,
        content.trim(),
        articleStatus
      ]
    );

    res.status(201).json({
      message: 'Article created successfully.',
      article: formatArticle(result.rows[0])
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to create article.' });
  }
};

// UPDATE an article
export const updateArticle = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      bookTitle,
      author,
      category,
      description,
      image,
      rating,
      content,
      status
    } = req.body;

    if (!title?.trim() || !bookTitle?.trim() ||
        !author?.trim() || !category?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: 'Please provide the required article details.'
      });
    }

    const articleStatus = status === 'published'
      ? 'published'
      : 'draft';

    const result = await pool.query(
      `UPDATE articles
       SET title = $1,
           book_title = $2,
           author = $3,
           category = $4,
           description = $5,
           image = $6,
           rating = $7,
           content = $8,
           status = $9,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $10
       RETURNING *`,
      [
        title.trim(),
        bookTitle.trim(),
        author.trim(),
        category.trim(),
        description || '',
        image || '',
        rating || 5,
        content.trim(),
        articleStatus,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    res.json({
      message: 'Article updated successfully.',
      article: formatArticle(result.rows[0])
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to update article.' });
  }
};

// DELETE an article
export const deleteArticle = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM articles
       WHERE id = $1
       RETURNING id`
      ,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Article not found.' });
    }

    res.json({ message: 'Article deleted successfully.' });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Unable to delete article.' });
  }
};