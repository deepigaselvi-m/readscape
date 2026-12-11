import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

function ArticleCard({ article }) {
  return (
    <article className="article-card">

      <Link to={`/articles/${article.id}`}>
        <div className="article-image">
          <img src={article.image} alt={article.bookTitle} />
        </div>
      </Link>

      <div className="article-info">

        <span className="article-category">
          {article.category}
        </span>

        <h3 className="serif">
          <Link to={`/articles/${article.id}`}>
            {article.title}
          </Link>
        </h3>

        <p className="book-author">
          {article.bookTitle} · {article.author}
        </p>

        <p className="article-description">
          {article.description}
        </p>

        <Link
          to={`/articles/${article.id}`}
          className="read-link"
        >
          Read Article <FaArrowRight />
        </Link>

      </div>
    </article>
  );
}

export default ArticleCard;