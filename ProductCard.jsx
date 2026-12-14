function ProductCard({ name, price, inStock }) {
  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p>{`₹${price}`}</p>
      {inStock ? (
        <span className="in-stock">
          In Stock
        </span>
      ) : (
        <span className="out-of-stock">
          Out of Stock
        </span>
      )}
    </div>
  );
}
export default ProductCard;
