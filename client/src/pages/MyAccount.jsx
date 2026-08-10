import Navbar from "../components/Navbar";
import {
  FaUser,
  FaHeart,
  FaShoppingCart,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function MyAccount() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <section className="account-page">
        <div className="account-card">

          <h1>My Account</h1>

          <p>
            Welcome back, <strong>{user?.name}</strong>! Manage your Art Gallery account below.
          </p>

          <div className="account-menu">

            <div
              className="account-item"
              onClick={() => navigate("/profile")}
            >
              <FaUser className="account-icon" />
              <span>My Profile</span>
            </div>

            <div
              className="account-item"
              onClick={() => navigate("/wishlist")}
            >
              <FaHeart className="account-icon" />
              <span>Wishlist</span>
            </div>

            <div
              className="account-item"
              onClick={() => navigate("/cart")}
            >
              <FaShoppingCart className="account-icon" />
              <span>Cart</span>
            </div>

            <div
              className="account-item logout"
              onClick={handleLogout}
            >
              <FaSignOutAlt className="account-icon" />
              <span>Logout</span>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default MyAccount;