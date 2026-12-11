import { Link } from 'react-router-dom';
import {
  FaInstagram,
  FaEnvelope,
  FaBookOpen
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-content">

        <div className="footer-brand">
          <FaBookOpen />
          <h2 className="serif">The Reading Room</h2>

          <p>
            A quiet corner for books, thoughts,
            interpretations and everything in between.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/articles">Articles</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-links">
          <h4>Connect</h4>

          <a href="mailto:hello@example.com">
            <FaEnvelope /> Email
          </a>

          <a href="https://instagram.com">
            <FaInstagram /> Instagram
          </a>
        </div>

      </div>

      <div className="footer-bottom container">
        <p>© 2026 The Reading Room. All rights reserved.</p>
        <p>Made for the love of literature.</p>
      </div>

    </footer>
  );
}

export default Footer;