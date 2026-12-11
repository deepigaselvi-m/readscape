import { Link } from 'react-router-dom';
import { FaArrowRight, FaStar, FaBookOpen } from 'react-icons/fa';
import ArticleCard from '../components/ArticleCard';
import useArticles from '../hooks/useArticles';

function Home() {
  const { articles, loading, error } = useArticles();

  return (
    <main>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="container hero-content">

          <div className="hero-text">

            <span className="eyebrow">
              AN INDEPENDENT LITERARY JOURNAL
            </span>

            <h1 className="serif">
              Between the pages,
              <br />
              <span>we find ourselves.</span>
            </h1>

            <p>
              A collection of thoughts, interpretations and
              conversations about the books that stay with us
              long after the final page.
            </p>

            <Link to="/articles" className="primary-button">
              Explore the Journal <FaArrowRight />
            </Link>

          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
              alt="A peaceful library"
            />

            <div className="image-caption">
              <span className="serif">A world within every book.</span>
            </div>
          </div>

        </div>
      </section>


      {/* FEATURED ARTICLE */}

      <section className="featured-section">
        <div className="container">

          <div className="section-heading">
            <div>
              <span className="eyebrow">EDITOR'S PICK</span>
              <h2 className="serif">Worth Turning Pages For</h2>
            </div>

            <Link to="/articles" className="view-all">
              All Articles <FaArrowRight />
            </Link>
          </div>

          <div className="featured-card">

            <div className="featured-image">
              <img
                src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=1000"
                alt="Books arranged on a shelf"
              />
            </div>

            <div className="featured-content">

              <span className="article-category">
                FEATURED REVIEW
              </span>

              <h2 className="serif">
                Some stories never really leave us.
              </h2>

              <p>
                There are books we finish, and then there are books
                that continue living in our thoughts. This is a space
                for exploring the latter.
              </p>

              <div className="featured-meta">
                <span>Literary Reflections</span>
                <span>6 min read</span>
              </div>

              <Link to="/articles" className="read-link">
                Read the Feature <FaArrowRight />
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* LATEST ARTICLES */}

      <section className="latest-section">
        <div className="container">

          <div className="section-heading">
            <div>
              <span className="eyebrow">FROM THE JOURNAL</span>
              <h2 className="serif">Recently Published</h2>
            </div>

            <Link to="/articles" className="view-all">
              View All <FaArrowRight />
            </Link>
          </div>

          {loading && <p>Loading articles...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && articles.length === 0 && (
            <p>No published articles yet. Check back soon!</p>
          )}

          {!loading && !error && articles.length > 0 && (
            <div className="article-grid">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                />
              ))}
            </div>
          )}

        </div>
      </section>


      {/* RECOMMENDED READING */}

      <section className="recommend-section">
        <div className="container recommend-content">

          <div>
            <span className="eyebrow">A LITTLE READING INSPIRATION</span>

            <h2 className="serif">
              Not sure what to read next?
            </h2>

            <p>
              Discover stories worth your time, characters worth
              remembering and books worth recommending.
            </p>

            <Link to="/articles" className="light-button">
              Find Your Next Read <FaArrowRight />
            </Link>
          </div>

          <div className="recommend-icon">
            <FaBookOpen />
            <div>
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;