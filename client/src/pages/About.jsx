import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <section className="about-page">

        <h1>About Art Gallery</h1>
<p className="about-subtitle">
          Turning precious memories into timeless handmade creations.
        </p>

        <div className="about-container">

          <div className="about-text">

            <h2>About Us</h2>

            <p>
              Welcome to <strong>Art Gallery</strong>! We create handmade
              faceless portraits, personalized keychains, and customized
              bookmarks that transform your special memories into beautiful
              keepsakes.
            </p>

            <p>
              Every artwork is carefully designed with attention to detail,
              making each piece unique and meaningful. Whether it's a birthday,
              anniversary, friendship, or any special moment, our goal is to
              create something that you'll treasure forever.
            </p>

          </div>

        </div>

        <div className="artist-section">

          <h2>Meet the Creator</h2>

          <p>
            Hi! I'm <strong>Sudarshana Sharma</strong>, the artist behind
            Art Gallery. I started this journey with a passion for creating
            personalized handmade artworks that bring smiles to people's faces.
            Every order is created with patience, creativity, and lots of love.
          </p>

        </div>

        <div className="why-choose">

    <h2>Why Choose Art Gallery?</h2>

    <p>
        We believe every memory deserves to be preserved beautifully.
        Here's why our customers love shopping with us.
    </p>

</div>

<div className="features">

    <div className="feature-card">
        <h3>🎨 Handmade with Love</h3>
        <p>
            Every artwork is carefully handmade with attention to every detail.
        </p>
    </div>

    <div className="feature-card">
        <h3>💖 Fully Personalized</h3>
        <p>
            Every product is customized according to your photos and memories.
        </p>
    </div>

    <div className="feature-card">
        <h3>✨ Premium Quality</h3>
        <p>
            We use quality materials to create beautiful and long-lasting keepsakes.
        </p>
    </div>

    <div className="feature-card">
        <h3>🎁 Perfect for Gifting</h3>
        <p>
            A thoughtful gift for birthdays, anniversaries, weddings and every special occasion.
        </p>
    </div>

    <div className="feature-card">
        <h3>🚚 Safe & Reliable delivery</h3>
        <p>
            We deliver your customized artworks safely to your doorstep.
        </p>
    </div>

</div>
 <div className="quote-section">

          <h2>"Every memory deserves to be remembered beautifully."</h2>

        </div>
      </section>
    </>
  );
}

export default About;