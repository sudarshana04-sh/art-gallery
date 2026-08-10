import { Link } from "react-router-dom";
import {
  FaRegHeart,
  FaShoppingCart,
  FaRegUser,
} from "react-icons/fa";

function Navbar() {
  const token = localStorage.getItem("token");

  return (
    <nav className="navbar">

      {/* =========================
          LEFT - LOGO
      ========================= */}

      <Link to="/" className="navbar-logo">
        <img
          src="/images/logo.png"
          alt="Art Gallery Logo"
          className="navbar-logo-image"
        />

        <span>Art Gallery</span>
      </Link>


      {/* =========================
          CENTER - MAIN NAVIGATION
      ========================= */}

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/signup">Signup</Link>
        </li>

      </ul>


      {/* =========================
          RIGHT - ACCOUNT / WISHLIST / CART
      ========================= */}

      <div className="navbar-actions">

        {token && (
          <Link
            to="/account"
            className="navbar-icon"
            title="My Account"
          >
            <FaRegUser />
          </Link>
        )}

        <Link
          to="/wishlist"
          className="navbar-icon"
          title="Wishlist"
        >
          <FaRegHeart />
        </Link>

        <Link
          to="/cart"
          className="navbar-icon"
          title="Cart"
        >
          <FaShoppingCart />
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;