import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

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