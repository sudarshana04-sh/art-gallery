function ProductCard({ image, size, price }) {
  return (
    <div className="product-card">

      <img src={image} alt={size} />

      <div className="product-info">

        <h3>Canvas Size</h3>

        <h2>{size}</h2>

        <p className="price">{price}</p>

        <button>Buy Now</button>

      </div>

    </div>
  );
}

export default ProductCard;