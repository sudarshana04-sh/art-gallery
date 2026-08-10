import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Shop() {
  return (
    <>
      <Navbar />

      <section className="collection-page">

        <h1>Choose Your Style</h1>

        <p>
          Every creation is handcrafted to celebrate your special moments.
        </p>

        <div className="style-container">

          <div className="style-card">

           <img src="/images/portrait.jpeg" alt="Faceless Portraits" />

            <h2>Faceless Portraits</h2>

            <p>
              Transform your memories into beautiful handmade illustrations.
            </p>

            <Link to="/collection/portraits">
              <button>View Collection</button>
            </Link>

          </div>

          <div className="style-card">

            <img src="/images/keychains.jpeg" alt="Keychains" />

            <h2>Keychains</h2>

            <p>
              Personalized keychains that keep your memories close.
            </p>

            <Link to="/collection/keychains">
              <button>View Collection</button>
            </Link>

          </div>

          <div className="style-card">

            <img src="/images/bookmark-cover.jpeg" alt="Bookmarks" />

            <h2>Bookmarks</h2>

            <p>
              Handmade bookmarks created especially for book lovers.
            </p>

            <Link to="/collection/bookmarks">
              <button>View Collection</button>
            </Link>

          </div>

        </div>

      </section>
    </>
  );
}

export default Shop;