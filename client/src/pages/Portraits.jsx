import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import API_URL from "../api";

function Portraits() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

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
    const fetchPortraits = async () => {
      try {
        const res = await axios.get(
          `${API_URL}/api/products/category/Portrait`
        );

        setProducts(res.data);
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

    fetchPortraits();
    fetchWishlist();
  }, []);

  // Check whether product is already wishlisted
  const isWishlisted = (productId) => {
    return wishlist.some(
      (item) =>
        item.product &&
        String(item.product._id) === String(productId)
    );
  };

  // =========================
  // Wishlist
  // =========================

  const toggleWishlist = async (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    const alreadyWishlisted = isWishlisted(productId);

    try {
      // =========================
      // REMOVE FROM WISHLIST
      // =========================

      if (alreadyWishlisted) {
        const item = wishlist.find(
          (w) =>
            w.product &&
            String(w.product._id) === String(productId)
        );

        // Immediately remove from UI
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

        // =========================
        // ADD TO WISHLIST
        // =========================

        // Immediately add product to UI
        const tempItem = {
          _id: `temp-${productId}`,
          product: {
            _id: productId,
          },
        };

        setWishlist((prev) => [
          ...prev,
          tempItem,
        ]);

        // Add to database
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

        // Replace temporary item with actual database item
        setWishlist((prev) =>
          prev.map((item) =>
            item._id === `temp-${productId}`
              ? res.data.wishlistItem
              : item
          )
        );
      }

  } catch (error) {
  if (handleAuthError(error)) {
    return;
  }

  console.error(error);

  // If something else goes wrong,
  // reload the actual wishlist from database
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

  // =========================
  // Add to Cart
  // =========================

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

  // =========================
  // Loading
  // =========================

  if (products.length === 0) {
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

        <h1>Faceless Portraits</h1>

        <p>
          Turn your precious memories into timeless handmade portraits.
          <br />
          Select your preferred size of the canvas:
        </p>

        <div className="products-grid">

          {products.map((item) => (

            <div
              className="product-card"
              key={item._id}
            >

              {/* Wishlist */}

              <FaHeart
                className="wishlist-icon"
                size={22}
                style={{
                  color: isWishlisted(item._id)
                    ? "red"
                    : "white",
                  cursor: "pointer",
                  transition: "0.2s ease",
                }}
                onClick={() =>
                  toggleWishlist(item._id)
                }
              />

              {/* Product Image */}

              <img
                src={item.image}
                alt={item.size}
              />

              {/* Product Information */}

              <h2>{item.size}</h2>

              <h3>₹{item.price}</h3>

              {/* Cart + WhatsApp Buttons */}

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

I'm interested in ordering a Faceless Portrait.

Canvas Size: ${item.size}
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

export default Portraits;