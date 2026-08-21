import { Link } from "react-router-dom";
import {
  FaRegHeart,
  FaShoppingCart,
  FaRegUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState, useEffect } from "react";

function Navbar() {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [menuOpen, setMenuOpen] = useState(false);


  /* =========================
     CHECK LOGIN STATUS
  ========================= */

  useEffect(() => {

    const checkLoginStatus = () => {
      setToken(localStorage.getItem("token"));
    };

    window.addEventListener("authChange", checkLoginStatus);

    return () => {
      window.removeEventListener("authChange", checkLoginStatus);
    };

  }, []);


  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (
    <nav className="navbar">

      {/* =========================
          LEFT - LOGO
      ========================= */}

      <Link
        to="/"
        className="navbar-logo"
        onClick={closeMenu}
      >
        <img
          src="/images/ArtGallery1.png"
          alt="Art Gallery Logo"
          className="navbar-logo-image"
        />

        <span>Art Gallery</span>
      </Link>


      {/* =========================
          CENTER - MAIN NAVIGATION
      ========================= */}

      <ul className={`nav-links ${menuOpen ? "mobile-open" : ""}`}>

        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
        </li>

        <li>
          <Link to="/login" onClick={closeMenu}>
            Login
          </Link>
        </li>


        {/* SIGNUP ONLY APPEARS WHEN USER IS NOT LOGGED IN */}

        {!token && (
          <li>
            <Link to="/signup" onClick={closeMenu}>
              Signup
            </Link>
          </li>
        )}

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


      {/* =========================
          MOBILE MENU BUTTON
      ========================= */}

      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

    </nav>
  );
}

export default Navbar;