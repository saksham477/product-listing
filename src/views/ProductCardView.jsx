function ProductCardView({ product, onAddToCart }) {
  const { title, price, rating, category, thumbnail } = product;

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={thumbnail}
          alt={title}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="product-body">
        <h2 className="product-title">{title}</h2>
        <p className="product-category">{category}</p>

        <div className="product-meta">
          <span className="product-price">${price.toFixed(2)}</span>
          <span className="product-rating">⭐ {rating.toFixed(1)}</span>
        </div>

        <button
          type="button"
          className="product-add-button"
          onClick={() => onAddToCart(product)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCardView;
