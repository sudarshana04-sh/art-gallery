import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Portrait",
    size: "",
    price: "",
    image: "",
    description: "",
    available: true,
  });

  // ==========================
  // Check Admin
  // ==========================

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!token || !user || user.role !== "admin") {
      navigate("/admin/login");
    }
  }, [navigate]);

  // ==========================
  // Fetch Products
  // ==========================

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );

      setProducts(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================
  // Form Input
  // ==========================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ==========================
  // Add Product
  // ==========================

  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/products",
        {
          ...formData,
          price: Number(formData.price),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added successfully! 🎉");

      setFormData({
        name: "",
        category: "Portrait",
        size: "",
        price: "",
        image: "",
        description: "",
        available: true,
      });

      setShowForm(false);

      fetchProducts();

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Unable to add product."
      );
    }
  };

  // ==========================
  // Edit Product
  // ==========================

  const startEditing = (product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "Portrait",
      size: product.size || "",
      price: product.price || "",
      image: product.image || "",
      description: product.description || "",
      available: product.available,
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/products/${editingProduct._id}`,
        {
          ...formData,
          price: Number(formData.price),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product updated successfully! ✅");

      setEditingProduct(null);
      setShowForm(false);

      setFormData({
        name: "",
        category: "Portrait",
        size: "",
        price: "",
        image: "",
        description: "",
        available: true,
      });

      fetchProducts();

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Unable to update product."
      );
    }
  };

  // ==========================
  // Delete Product
  // ==========================

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product deleted successfully.");

      fetchProducts();

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Unable to delete product."
      );
    }
  };

  // ==========================
  // Cancel Form
  // ==========================

  const cancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);

    setFormData({
      name: "",
      category: "Portrait",
      size: "",
      price: "",
      image: "",
      description: "",
      available: true,
    });
  };

  // ==========================
  // Filter Products
  // ==========================

  const filteredProducts =
    category === "All"
      ? products
      : products.filter(
          (product) => product.category === category
        );

  if (loading) {
    return (
      <div className="admin-loading">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">

      {/* Header */}

      <header className="admin-header">

        <div>
          <h1>Art Gallery Admin</h1>
          <p>Manage your products</p>
        </div>

        <button
          className="admin-logout-button"
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/admin/login");
          }}
        >
          Logout
        </button>

      </header>


      {/* Overview */}

      <section className="admin-overview">

        <div className="admin-stat-card">

          <span>📦</span>

          <div>
            <h2>{products.length}</h2>
            <p>Available Products</p>
          </div>

        </div>

        <div className="admin-stat-card">

          <span>🎨</span>

          <div>
            <h2>
              {
                products.filter(
                  (product) =>
                    product.category === "Portrait"
                ).length
              }
            </h2>

            <p>Portraits</p>
          </div>

        </div>

        <div className="admin-stat-card">

          <span>🔑</span>

          <div>
            <h2>
              {
                products.filter(
                  (product) =>
                    product.category === "Keychain"
                ).length
              }
            </h2>

            <p>Keychains</p>
          </div>

        </div>

        <div className="admin-stat-card">

          <span>📖</span>

          <div>
            <h2>
              {
                products.filter(
                  (product) =>
                    product.category === "Bookmark"
                ).length
              }
            </h2>

            <p>Bookmarks</p>
          </div>

        </div>

      </section>


      {/* Product Management */}

      <section className="admin-products-section">

        <div className="admin-products-header">

          <div>
            <h2>Product Management</h2>
            <p>
              Add, edit and manage your Art Gallery products.
            </p>
          </div>

          <button
            className="add-product-button"
            onClick={() => {
              if (showForm) {
                cancelForm();
              } else {
                setShowForm(true);
              }
            }}
          >
            {showForm ? "Cancel" : "+ Add Product"}
          </button>

        </div>


        {/* Product Form */}

        {showForm && (

          <div className="admin-product-form">

            <h2>
              {editingProduct
                ? "Edit Product"
                : "Add New Product"}
            </h2>

            <form
              onSubmit={
                editingProduct
                  ? handleUpdateProduct
                  : handleAddProduct
              }
            >

              <div className="admin-form-grid">

                <div className="admin-form-group">
                  <label>Product Name</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Example: Custom Portrait"
                    required
                  />
                </div>


                <div className="admin-form-group">
                  <label>Category</label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="Portrait">
                      Portrait
                    </option>

                    <option value="Keychain">
                      Keychain
                    </option>

                    <option value="Bookmark">
                      Bookmark
                    </option>
                  </select>
                </div>


                <div className="admin-form-group">
                  <label>Size</label>

                  <input
                    type="text"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    placeholder="Example: 12 × 16"
                    required
                  />
                </div>


                <div className="admin-form-group">
                  <label>Price</label>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Example: 850"
                    min="0"
                    required
                  />
                </div>


                <div className="admin-form-group admin-full-width">
                  <label>Image URL</label>

                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Paste product image URL"
                    required
                  />
                </div>


                <div className="admin-form-group admin-full-width">
                  <label>Description</label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe the product"
                    rows="4"
                    required
                  />
                </div>


                <div className="admin-available">

                  <input
                    type="checkbox"
                    name="available"
                    checked={formData.available}
                    onChange={handleChange}
                    id="available"
                  />

                  <label htmlFor="available">
                    Product available
                  </label>

                </div>

              </div>


              <div className="admin-form-buttons">

                <button
                  type="submit"
                  className="save-product-button"
                >
                  {editingProduct
                    ? "Update Product"
                    : "Add Product"}
                </button>

                <button
                  type="button"
                  className="cancel-product-button"
                  onClick={cancelForm}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}


        {/* Category Filter */}

        <div className="admin-category-filter">

          <button
            className={
              category === "All"
                ? "active"
                : ""
            }
            onClick={() => setCategory("All")}
          >
            All
          </button>

          <button
            className={
              category === "Portrait"
                ? "active"
                : ""
            }
            onClick={() =>
              setCategory("Portrait")
            }
          >
            Portraits
          </button>

          <button
            className={
              category === "Keychain"
                ? "active"
                : ""
            }
            onClick={() =>
              setCategory("Keychain")
            }
          >
            Keychains
          </button>

          <button
            className={
              category === "Bookmark"
                ? "active"
                : ""
            }
            onClick={() =>
              setCategory("Bookmark")
            }
          >
            Bookmarks
          </button>

        </div>


        {/* Products */}

        <div className="admin-product-grid">

          {filteredProducts.map((product) => (

            <div
              className="admin-product-card"
              key={product._id}
            >

              <img
                src={product.image}
                alt={product.name || product.size}
              />

              <div className="admin-product-info">

                <span className="admin-product-category">
                  {product.category}
                </span>

                <h3>
                  {product.name}
                </h3>

                <p>
                  {product.size}
                </p>

                <strong>
                  ₹{product.price}
                </strong>

                <div className="admin-product-actions">

                  <button
                    className="edit-product-button"
                    onClick={() =>
                      startEditing(product)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-product-button"
                    onClick={() =>
                      deleteProduct(product._id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default AdminDashboard;