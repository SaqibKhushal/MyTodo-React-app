import PropTypes from "prop-types";
import { Link } from "react-router-dom";

export default function Navbar({ title, isAllow }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">{title}</div>
        {isAllow && (
          <ul className="nav-linksP">
            <li className="nav-links">
              <Link to="/">Home</Link>
            </li>
            <li className="nav-links">
              <Link to="/about">About</Link>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
}

Navbar.defaultProps = {
  title: "Your Title Here",
  isAllow: true,
};

Navbar.propTypes = {
  title: PropTypes.string,
  isAllow: PropTypes.bool.isRequired,
};
