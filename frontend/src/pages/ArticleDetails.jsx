import { Link, useParams } from 'react-router-dom';

import {
  FaArrowLeft,
  FaStar,
  FaClock,
  FaCalendarAlt,
  FaBookOpen
} from 'react-icons/fa';

import { getAllArticles } from '../data/articleStore';
import ArticleCard from '../components/ArticleCard';

function ArticleDetails() {
  const articles = getAllArticles();

  const { id } = useParams();

  const article = articles.find(
    item => item.id === Number(id)
  );

  if (!article) {
    return (
      <div className="container placeholder-page">
        <h1 className="serif">Article not found.</h1>
        <Link to="/articles">Return to the journal</Link>
      </div>
    );
  }

  const relatedArticles = articles.filter(
    item =>
      item.id !== article.id &&
      item.category === article.category
  ).slice(0, 2);

  const paragraphs = article.content.split('\n\n');

  return (

    <main className="article-detail-page">

      {/* BREADCRUMB */}

      <div className="container article-breadcrumb">

        <Link to="/articles">
          <FaArrowLeft /> Back to Articles
        </Link>

        <span>/</span>

        <span>{article.category}</span>

      </div>


      {/* ARTICLE HEADER */}

      <section className="article-detail-header">

        <div className="container article-header-content">

          <span className="eyebrow">
            {article.category.toUpperCase()}
          </span>

          <h1 className="serif">
            {article.title}
          </h1>

          <p className="detail-book-info">
            A reflection on <strong>{article.bookTitle}</strong>
            {' '}by {article.author}
          </p>

          <div className="article-metadata">

            <span>
              <FaCalendarAlt />
              {article.date}
            </span>

            <span>
              <FaClock />
              {Math.max(
                1,
                Math.ceil(article.content.split(/\s+/).length / 200)
              )} min read
            </span>

          </div>

        </div>

      </section>


      {/* BOOK COVER */}

      <section className="article-cover-section">

        <div className="container">

          <img
            src={article.image}
            alt={article.bookTitle}
            className="article-main-cover"
          />

          <p className="cover-caption">
            {article.bookTitle} — {article.author}
          </p>

        </div>

      </section>


      {/* ARTICLE CONTENT */}

      <section className="article-body-section">

        <div className="article-body">

          <div className="article-opening">

            <span className="opening-mark">“</span>

            <p className="serif">
              Some stories stay with us long after we turn
              the final page.
            </p>

          </div>

          {paragraphs.map((paragraph, index) => (

            <p key={index} className="article-paragraph">
              {paragraph}
            </p>

          ))}


          {/* PERSONAL RATING */}

          <div className="personal-verdict">

            <span className="eyebrow">
              MY PERSONAL VERDICT
            </span>

            <h2 className="serif">
              A book worth remembering.
            </h2>

            <div className="rating-stars">

              {Array.from({ length: 5 }).map((_, index) => (

                <FaStar
                  key={index}
                  className={
                    index < Math.floor(article.rating)
                      ? 'star-filled'
                      : index < article.rating
                        ? 'star-half'
                        : 'star-empty'
                  }
                />

              ))}

              <span>{article.rating}/5</span>

            </div>

          </div>


          {/* END OF ARTICLE */}

          <div className="article-end">

            <FaBookOpen />

            <p className="serif">
              Until the next story.
            </p>

          </div>

          <Link to="/articles" className="back-to-library">
            <FaArrowLeft /> Return to the Journal
          </Link>

        </div>

      </section>


      {/* RELATED ARTICLES */}

      {relatedArticles.length > 0 && (

        <section className="related-section">

          <div className="container">

            <div className="section-heading">

              <div>
                <span className="eyebrow">
                  KEEP EXPLORING
                </span>

                <h2 className="serif">
                  More to Read
                </h2>
              </div>

              <Link to="/articles" className="view-all">
                All Articles
              </Link>

            </div>

            <div className="article-grid">

              {relatedArticles.map(item => (

                <ArticleCard
                  key={item.id}
                  article={item}
                />

              ))}

            </div>

          </div>

        </section>

      )}

    </main>

  );
}

export default ArticleDetails;