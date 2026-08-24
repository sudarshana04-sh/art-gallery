import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import API_URL from "../api";

function Keychains() {
  const [keychains, setKeychains] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Handle expired login session
  const handleAuthError = (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      alert("Session timeout, please login again.");

      window.location.href = "/login";

      return true;
    }

    return false;
  };

  useEffect(() => {
    const fetchKeychains = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/products/category/Keychain`
        );

        setKeychains(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    const fetchWishlist = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        const res = await axios.get(
          `${API_URL}/api/wishlist`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setWishlist(res.data);
      } catch (error) {
        if (!handleAuthError(error)) {
          console.error(error);
        }
      }
    };

    fetchKeychains();
    fetchWishlist();
  }, []);

  // Check Wishlist
  const isWishlisted = (productId) => {
    return wishlist.some(
      (item) =>
        item.product &&
        String(item.product._id) === String(productId)
    );
  };

  // Toggle Wishlist
  const toggleWishlist = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    const alreadyWishlisted = isWishlisted(productId);

    try {
      if (alreadyWishlisted) {
        const item = wishlist.find(
          (w) =>
            w.product &&
            String(w.product._id) === String(productId)
        );

        setWishlist((prev) =>
          prev.filter((w) => w._id !== item._id)
        );

        await axios.delete(
          `${API_URL}/api/wishlist/${item._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        const tempItem = {
          _id: `temp-${productId}`,
          product: {
            _id: productId,
          },
        };

        setWishlist((prev) => [...prev, tempItem]);

        const res = await axios.post(
          `${API_URL}/api/wishlist/add`,
          {
            productId,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setWishlist((prev) =>
          prev.map((item) =>
            item._id === `temp-${productId}`
              ? res.data.wishlistItem
              : item
          )
        );
      }
    } catch (error) {
      // If token has expired, stop here.
      if (handleAuthError(error)) {
        return;
      }

      console.error(error);

      // If another error occurs,
      // reload the actual wishlist from database.
      try {
        const res = await axios.get(
          `${API_URL}/api/wishlist`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setWishlist(res.data);

      } catch (reloadError) {
        if (!handleAuthError(reloadError)) {
          console.error(reloadError);
        }
      }
    }
  };

  // Add to Cart
  const addToCart = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      await axios.post(
        `${API_URL}/api/cart/add`,
        {
          productId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to cart! 🛒");

    } catch (error) {
      if (!handleAuthError(error)) {
        console.error(error);
        alert("Unable to add product to cart.");
      }
    }
  };

  if (keychains.length === 0) {
    return (
      <>
        <Navbar />

        <h2
          style={{
            textAlign: "center",
            marginTop: "100px",
          }}
        >
          Loading...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="products-page">

        <h1>Keychains</h1>

        <p>
          Choose your favorite keychain shape and place your order.
        </p>

        <div className="products-grid">

          {keychains.map((item) => (

            <div
              className="product-card"
              key={item._id}
            >

              {/* Wishlist */}

              <FaHeart
                className="wishlist-icon"
                color={
                  isWishlisted(item._id)
                    ? "red"
                    : "white"
                }
                size={22}
                onClick={() =>
                  toggleWishlist(item._id)
                }
              />

              <img
                src={item.image}
                alt={item.size}
              />

              <h2>{item.size}</h2>

              <h3>₹{item.price}</h3>

              {/* Cart + WhatsApp */}

              <div className="product-buttons">

                <button
                  className="cart-button"
                  onClick={() =>
                    addToCart(item._id)
                  }
                >
                  Add to Cart
                </button>

                <button
                  className="whatsapp-button"
                  onClick={() =>
                    window.open(
                      `https://wa.me/917099311104?text=${encodeURIComponent(
                        `Hello Art Gallery!

I'm interested in ordering a ${item.size} Keychain.

Price: ₹${item.price}

Please let me know the ordering process. Thank you!`
                      )}`,
                      "_blank"
                    )
                  }
                >
                  Order on WhatsApp
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>
    </>
  );
}

export default Keychains;