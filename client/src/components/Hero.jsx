import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        {/* Order Announcement */}

        <div className="hero-announcement">

          <h3>A Little Announcement!!</h3>

          <p>
            Currently not accepting orders for the month of December.
            We'll be back and ready to create your beautiful
            artworks from January 2027 onwards.
          </p>

          <p className="advance-booking">
            Advance bookings for January are now open! 🤍
          </p>

        </div>

        <h1>
          Discover Beautiful
          <br />
          Handmade Art
        </h1>

        <p>
          Celebrate your special moments with custom faceless portraits,
          canvas paintings, and personalized handmade artwork created with love.
        </p>

        <Link to="/shop">
          <button className="hero-btn">
            Explore Collection
          </button>
        </Link>

      </div>

      <div className="hero-image">

        <img
          src="/images/finally.jpeg"
          alt="Art Gallery handmade artwork collection"
        />

      </div>

    </section>
  );
}

export default Hero;