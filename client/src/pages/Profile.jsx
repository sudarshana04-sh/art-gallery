import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />

      <section className="profile-page">

        <h1>My Profile</h1>

        <div className="profile-card">

          <div className="profile-info">

            <h2>Personal Information</h2>

            <div className="profile-field">
              <span>Name</span>
              <p>{user?.name || "Not available"}</p>
            </div>

            <div className="profile-field">
              <span>Email</span>
              <p>{user?.email || "Not available"}</p>
            </div>

          </div>


          <div className="profile-links">

            <Link
              to="/wishlist"
              className="profile-option"
            >
              <span className="profile-option-icon">
                ❤️
              </span>

              <div>
                <h3>My Wishlist</h3>
                <p>View your saved products</p>
              </div>
            </Link>


            <Link
              to="/cart"
              className="profile-option"
            >
              <span className="profile-option-icon">
                🛒
              </span>

              <div>
                <h3>My Cart</h3>
                <p>View products in your cart</p>
              </div>
            </Link>

          </div>

        </div>

      </section>
    </>
  );
}

export default Profile;