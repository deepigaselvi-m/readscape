import { Link, NavLink } from 'react-router-dom';
import { FaBookOpen } from 'react-icons/fa';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">

        <Link to="/" className="brand">
          <FaBookOpen className="brand-icon" />
          <span className="serif">The Reading Room</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <Link to="/articles" className="nav-button">
          Explore Books
        </Link>

      </div>
    </header>
  );
}

export default Navbar;