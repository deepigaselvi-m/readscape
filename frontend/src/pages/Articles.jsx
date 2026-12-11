import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  FaSearch,
  FaBookOpen,
  FaArrowRight,
  FaTimes
} from 'react-icons/fa';

import ArticleCard from '../components/ArticleCard';
import { getAllArticles } from '../data/articleStore';

function Articles() {
  const articles = getAllArticles();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    'All',
    ...new Set(articles.map(article => article.category))
  ];

  const suggestions = [
    'Fantasy',
    'Classic Literature',
    'Young Adult',
    'Literary Fiction'
  ];

  const filteredArticles = articles.filter(article => {

    const query = search.toLowerCase();

    const matchesSearch =
      article.title.toLowerCase().includes(query) ||
      article.bookTitle.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="articles-page">

      <section className="article-library">

        <div className="container">

          {/* SEARCH */}

          <div className="library-search-section">

            <span className="eyebrow">
              THE READING ROOM ARCHIVE
            </span>

            <h1 className="serif">
              Find your next read.
            </h1>

            <p>
              Explore book reviews, literary reflections
              and conversations about stories worth remembering.
            </p>

            <div className="search-box">

              <FaSearch />

              <input
                type="text"
                placeholder="Search books, authors, genres or articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch('')}>
                  <FaTimes />
                </button>
              )}

            </div>

          </div>


          {/* SUGGESTIONS */}

          {!search && (

            <div className="search-suggestions">

              <span>EXPLORE BY INTEREST</span>

              <div className="suggestion-list">

                {suggestions.map(item => (

                  <button
                    key={item}
                    onClick={() => {
                      setSearch(item);
                      setSelectedCategory('All');
                    }}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

          )}


          {/* CATEGORY FILTERS */}

          <div className="category-filters">

            {categories.map(category => (

              <button
                key={category}
                className={
                  selectedCategory === category
                    ? 'category-button selected'
                    : 'category-button'
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>


          {/* ARTICLE COLLECTION */}

          <div className="library-heading">

            <div>
              <span className="eyebrow">
                {search ? 'SEARCH RESULTS' : 'THE COLLECTION'}
              </span>

              <h2 className="serif">
                {search ? 'Matching Stories' : 'All Articles'}
              </h2>
            </div>

            <span className="result-count">
              {filteredArticles.length} articles
            </span>

          </div>


          {filteredArticles.length > 0 ? (

            <div className="article-grid">

              {filteredArticles.map(article => (

                <ArticleCard
                  key={article.id}
                  article={article}
                />

              ))}

            </div>

          ) : (

            <div className="no-results">

              <FaBookOpen />

              <h3 className="serif">
                No stories found.
              </h3>

              <p>
                We couldn't find anything matching your search.
              </p>

              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                }}
              >
                Clear Search <FaArrowRight />
              </button>

            </div>

          )}

        </div>

      </section>

    </main>
  );
}

export default Articles;