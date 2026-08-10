import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      const res = await axios.get(
        "http://localhost:5000/api/wishlist",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWishlist(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Remove from Wishlist
  const removeFromWishlist = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/wishlist/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setWishlist((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  // Add to Cart
  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      await axios.post(
        "http://localhost:5000/api/cart/add",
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
      console.error(error);
      alert("Unable to add product to cart.");
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <h2
          style={{
            textAlign: "center",
            marginTop: "100px",
          }}
        >
          Loading wishlist...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="wishlist-page">

        <h1>
          My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <h2>Your wishlist is empty.</h2>

            <p>
              Save products you love and come back to them later.
            </p>
          </div>
        ) : (
          <div className="wishlist-grid">

            {wishlist.map((item) => (

              <div
                className="wishlist-card"
                key={item._id}
              >

                <img
                  src={item.product.image}
                  alt={
                    item.product.name ||
                    item.product.size
                  }
                />

                <h2>
                  {item.product.name ||
                    item.product.size}
                </h2>

                {item.product.size && (
                  <p>
                    Size: {item.product.size}
                  </p>
                )}

                <h3>
                  ₹{item.product.price}
                </h3>

                <div className="wishlist-actions">

                  <button
                    className="cart-button"
                    onClick={() =>
                      addToCart(item.product._id)
                    }
                  >
                    Add to Cart
                  </button>

                  <button
                    className="whatsapp-button"
                    onClick={() =>
                      window.open(
                        `https://wa.me/917099311104?text=${encodeURIComponent(
                          `Hello Art Gallery! 👋

I'm interested in ordering a ${
                            item.product.name ||
                            item.product.size
                          }.

Price: ₹${item.product.price}

Please let me know the ordering process. Thank you! 😊`
                        )}`,
                        "_blank"
                      )
                    }
                  >
                    Order on WhatsApp
                  </button>

                </div>

                <button
                  className="remove-wishlist-button"
                  onClick={() =>
                    removeFromWishlist(item._id)
                  }
                >
                  Remove from Wishlist
                </button>

              </div>

            ))}

          </div>
        )}

      </section>
    </>
  );
}

export default Wishlist;