import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home-main">

        <Hero />

        {/* =========================
            EXPLORE OUR COLLECTION
        ========================= */}

        <section className="home-collections">

        

          <p className="collection-intro">
            Discover our handmade creations and find something
            special for yourself or someone you love.
          </p>

          <div className="home-style-container">

            {/* Portraits */}

            <Link
              to="/collection/portraits"
              className="home-style-card"
            >
              <img
                src="/images/portrait.jpeg"
                alt="Faceless Portraits"
              />

              <h3>Faceless Portraits</h3>

              <p>
                Transform your memories into beautiful
                handmade illustrations.
              </p>

              <span>View Collection →</span>
            </Link>


            {/* Keychains */}

            <Link
              to="/collection/keychains"
              className="home-style-card"
            >
              <img
                src="/images/keychains.jpeg"
                alt="Keychains"
              />

              <h3>Keychains</h3>

              <p>
                Personalized keychains that keep your
                memories close.
              </p>

              <span>View Collection →</span>
            </Link>


            {/* Bookmarks */}

            <Link
              to="/collection/bookmarks"
              className="home-style-card"
            >
              <img
                src="/images/bookmark-cover.jpeg"
                alt="Bookmarks"
              />

              <h3>Bookmarks</h3>

              <p>
                Handmade bookmarks created especially
                for book lovers.
              </p>

              <span>View Collection →</span>
            </Link>

          </div>

        </section>

      </div>


      {/* =========================
          STAY CONNECTED
      ========================= */}

      <footer className="footer">

        <h2>Stay Connected</h2>

        <p className="footer-text">
          Thank you for visiting <strong>Art Gallery</strong>.
          Follow us for the latest handmade creations,
          custom portraits, keychains, and bookmarks.
        </p>

        <div className="footer-contact">

          <a
            href="https://instagram.com/art__gallery04"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FaInstagram className="social-icon" />
            @art__gallery04
          </a>


          <a
            href="mailto:sudarshanasharma04@gmail.com"
            className="contact-item"
          >
            <MdEmail className="social-icon" />
            sudarshanasharma04@gmail.com
          </a>


          <a
            href="https://wa.me/917099311104"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FaWhatsapp className="social-icon" />
            +91 70993 11104
          </a>

        </div>

        <hr />

        <p className="copyright">
          © 2026 Art Gallery • Sudarshana Sharma
        </p>

      </footer>

    </>
  );
}

export default Home;