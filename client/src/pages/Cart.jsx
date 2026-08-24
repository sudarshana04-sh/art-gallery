import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaWhatsapp } from "react-icons/fa";
import API_URL from "../api";

function Cart() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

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

  // Fetch cart
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      const res = await axios.get(
        `${API_URL}/api/cart`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCart(res.data);

    } catch (error) {
      if (!handleAuthError(error)) {
        console.error(error);
      }

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Increase quantity
  const increaseQuantity = async (item) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${API_URL}/api/cart/${item._id}`,
        {
          quantity: item.quantity + 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchCart();

    } catch (error) {
      if (!handleAuthError(error)) {
        console.error(error);
      }
    }
  };

  // Decrease quantity
  const decreaseQuantity = async (item) => {
    if (item.quantity === 1) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `${API_URL}/api/cart/${item._id}`,
        {
          quantity: item.quantity - 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchCart();

    } catch (error) {
      if (!handleAuthError(error)) {
        console.error(error);
      }
    }
  };

  // Remove product from cart
  const removeItem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `${API_URL}/api/cart/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchCart();

    } catch (error) {
      if (!handleAuthError(error)) {
        console.error(error);
      }
    }
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  // WhatsApp ordering
  const orderOnWhatsApp = () => {
    let message = `Hello Art Gallery!\n\n`;

    message +=
      `I would like to place an order for the following products:\n\n`;

    cart.forEach((item) => {
      message += `• ${item.product.name}`;

      if (item.product.size) {
        message += ` (${item.product.size})`;
      }

      message += `\n`;
      message += `  Quantity: ${item.quantity}\n`;
      message += `  Price: ₹${item.product.price} each\n`;
      message += `  Subtotal: ₹${
        item.product.price * item.quantity
      }\n\n`;
    });

    message += `--------------------------\n`;
    message += `Total: ₹${total}\n\n`;
    message +=
      `Please let me know the ordering process. Thank you!`;

    const whatsappURL =
      `https://wa.me/917099311104?text=${encodeURIComponent(
        message
      )}`;

    window.open(whatsappURL, "_blank");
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
          Loading cart...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="cart-page">

        <h1>Your Cart 🛒</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">

            <h2>Your cart is empty.</h2>

            <p>
              Add some beautiful handmade products to your cart.
            </p>

          </div>
        ) : (
          <>

            <div className="cart-items">

              {cart.map((item) => (

                <div
                  className="cart-item"
                  key={item._id}
                >

                  <img
                    src={item.product.image}
                    alt={item.product.name}
                  />

                  <div className="cart-item-info">

                    <h2>
                      {item.product.name}
                    </h2>

                    {item.product.size && (
                      <p>
                        Size: {item.product.size}
                      </p>
                    )}

                    <h3>
                      ₹{item.product.price}
                    </h3>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          decreaseQuantity(item)
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item)
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-cart-button"
                      onClick={() =>
                        removeItem(item._id)
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* CART SUMMARY */}

            <div className="cart-summary">

              <div className="cart-summary-actions">

                <button
                  className="whatsapp-order-button"
                  onClick={orderOnWhatsApp}
                >
                  <FaWhatsapp />
                  Order on WhatsApp
                </button>

                <h2>
                  Total: ₹{total}
                </h2>

              </div>

              <button
                className="continue-shopping"
                onClick={() =>
                  window.history.back()
                }
              >
                Continue Shopping
              </button>

            </div>

          </>
        )}

      </section>
    </>
  );
}

export default Cart;