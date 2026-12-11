import { useState } from 'react';
import {
  FaBookOpen,
  FaFileAlt,
  FaPen,
  FaPlus,
  FaSignOutAlt,
  FaEye,
  FaEdit,
  FaTrash
} from 'react-icons/fa';

function AdminDashboard() {
  const [articles, setArticles] = useState(() => {
    return JSON.parse(localStorage.getItem('adminArticles') || '[]');
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    title: '',
    bookTitle: '',
    author: '',
    category: 'Literary Fiction',
    description: '',
    image: '',
    rating: '5',
    content: ''
  };

  const [formData, setFormData] = useState(initialForm);

  const updateStorage = (updatedArticles) => {
    setArticles(updatedArticles);
    localStorage.setItem(
      'adminArticles',
      JSON.stringify(updatedArticles)
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openNewArticle = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(true);
  };

  const editArticle = (article) => {
    setFormData({
      title: article.title,
      bookTitle: article.bookTitle,
      author: article.author,
      category: article.category,
      description: article.description,
      image: article.image,
      rating: String(article.rating),
      content: article.content
    });

    setEditingId(article.id);
    setShowForm(true);
  };

  const saveArticle = (status) => {
    if (
      !formData.title.trim() ||
      !formData.bookTitle.trim() ||
      !formData.author.trim() ||
      !formData.content.trim()
    ) {
      alert('Please fill in the title, book details and article content.');
      return;
    }

    let updatedArticles;

    if (editingId !== null) {
      updatedArticles = articles.map((article) =>
        article.id === editingId
          ? {
              ...article,
              ...formData,
              rating: Number(formData.rating),
              status
            }
          : article
      );
    } else {
      const newArticle = {
        ...formData,
        id: Date.now(),
        rating: Number(formData.rating),
        date: new Date().toISOString().split('T')[0],
        status
      };

      updatedArticles = [...articles, newArticle];
    }

    updateStorage(updatedArticles);

    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);

    alert(
      status === 'published'
        ? 'Article published successfully!'
        : 'Draft saved successfully!'
    );
  };

  const deleteArticle = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this article?'
    );

    if (!confirmed) return;

    const updatedArticles = articles.filter(
      (article) => article.id !== id
    );

    updateStorage(updatedArticles);
  };

  const publishDraft = (article) => {
    const updatedArticles = articles.map((item) =>
      item.id === article.id
        ? { ...item, status: 'published' }
        : item
    );

    updateStorage(updatedArticles);
  };

  const publishedCount = articles.filter(
    (article) => article.status === 'published'
  ).length;

  const draftCount = articles.filter(
    (article) => article.status === 'draft'
  ).length;

  return (
    <main className="admin-layout">

      <aside className="admin-sidebar">

        <div className="admin-brand">
          <FaBookOpen />
          <span className="serif">The Reading Room</span>
        </div>

        <p className="admin-label">WORKSPACE</p>

        <button
          className={`admin-nav ${!showForm ? 'active' : ''}`}
          onClick={() => setShowForm(false)}
        >
          <FaEye /> Overview
        </button>

        <button
          className="admin-nav"
          onClick={openNewArticle}
        >
          <FaPlus /> Write Article
        </button>

        <button
          className="admin-nav"
          onClick={() => setShowForm(false)}
        >
          <FaFileAlt /> All Articles
        </button>

        <div className="admin-sidebar-bottom">
          <a href="/" className="admin-nav">
            <FaSignOutAlt /> Back to Website
          </a>
        </div>

      </aside>

      <section className="admin-main">

        <header className="admin-topbar">
          <div>
            <span className="eyebrow">CONTENT MANAGEMENT</span>
            <h1 className="serif">Dashboard</h1>
          </div>

          <button
            className="primary-button"
            onClick={openNewArticle}
          >
            <FaPlus /> New Article
          </button>
        </header>

        <div className="admin-welcome">
          <h2 className="serif">Welcome to your journal.</h2>
          <p>
            Manage your writing, organize your reviews
            and share stories with your readers.
          </p>
        </div>

        <div className="admin-stats">

          <div className="admin-stat-card">
            <FaBookOpen />
            <span>Total Articles</span>
            <h2>{articles.length}</h2>
          </div>

          <div className="admin-stat-card">
            <FaEye />
            <span>Published</span>
            <h2>{publishedCount}</h2>
          </div>

          <div className="admin-stat-card">
            <FaFileAlt />
            <span>Drafts</span>
            <h2>{draftCount}</h2>
          </div>

        </div>

        {showForm ? (

          <section className="admin-editor">

            <div className="admin-section-heading">
              <div>
                <span className="eyebrow">EDITOR</span>

                <h2 className="serif">
                  {editingId !== null
                    ? 'Edit Article'
                    : 'Write a New Article'}
                </h2>
              </div>

              <button
                className="close-editor"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData(initialForm);
                }}
              >
                Cancel
              </button>
            </div>

            <div className="admin-form">

              <div className="admin-form-group">
                <label>Article Title</label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter your article title"
                />
              </div>

              <div className="admin-form-row">

                <div className="admin-form-group">
                  <label>Book Title</label>
                  <input
                    name="bookTitle"
                    value={formData.bookTitle}
                    onChange={handleChange}
                    placeholder="Book name"
                  />
                </div>

                <div className="admin-form-group">
                  <label>Book Author</label>
                  <input
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Author name"
                  />
                </div>

              </div>

              <div className="admin-form-row">

                <div className="admin-form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option>Literary Fiction</option>
                    <option>Classic Literature</option>
                    <option>Fantasy</option>
                    <option>Young Adult</option>
                    <option>Romance</option>
                    <option>Mystery</option>
                    <option>Non-Fiction</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Rating</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                  >
                    <option value="5">5 / 5</option>
                    <option value="4">4 / 5</option>
                    <option value="3">3 / 5</option>
                    <option value="2">2 / 5</option>
                    <option value="1">1 / 5</option>
                  </select>
                </div>

              </div>

              <div className="admin-form-group">
                <label>Book Cover Image URL</label>
                <input
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Paste an image URL"
                />
              </div>

              <div className="admin-form-group">
                <label>Short Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Write a short introduction..."
                />
              </div>

              <div className="admin-form-group">
                <label>Article Content</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows="12"
                  placeholder="Write your review here. Separate paragraphs with blank lines..."
                />
              </div>

              <div className="admin-form-actions">

                <button
                  className="secondary-button"
                  onClick={() => saveArticle('draft')}
                >
                  Save Draft
                </button>

                <button
                  className="primary-button"
                  onClick={() => saveArticle('published')}
                >
                  Publish Article <FaPen />
                </button>

              </div>

            </div>

          </section>

        ) : (

          <section className="admin-articles">

            <div className="admin-section-heading">
              <div>
                <span className="eyebrow">YOUR CONTENT</span>
                <h2 className="serif">Manage Articles</h2>
              </div>
            </div>

            {articles.length === 0 ? (

              <div className="admin-empty">
                <FaBookOpen />

                <h3 className="serif">
                  Your journal starts here.
                </h3>

                <p>You haven't created any articles yet.</p>

                <button
                  className="primary-button"
                  onClick={openNewArticle}
                >
                  <FaPlus /> Write Your First Article
                </button>
              </div>

            ) : (

              <div className="admin-article-list">

                {articles.map((article) => (

                  <div
                    className="admin-article-row"
                    key={article.id}
                  >

                    <div className="admin-article-info">
                      <h3>{article.title}</h3>

                      <p>
                        {article.bookTitle} · {article.author}
                      </p>

                      <span className={`status-badge ${article.status}`}>
                        {article.status}
                      </span>
                    </div>

                    <div className="admin-article-actions">

                      {article.status === 'draft' && (
                        <button
                          title="Publish"
                          onClick={() => publishDraft(article)}
                        >
                          <FaEye />
                        </button>
                      )}

                      <button
                        title="Edit"
                        onClick={() => editArticle(article)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        title="Delete"
                        className="delete-action"
                        onClick={() => deleteArticle(article.id)}
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        )}

      </section>

    </main>
  );
}

export default AdminDashboard;