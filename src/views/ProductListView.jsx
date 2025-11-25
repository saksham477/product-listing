import ProductCardView from "./ProductCardView.jsx";

function ProductListView({ products, isLoading, onAddToCart }) {
  if (!isLoading && products.length === 0) {
    return <p className="empty-text">No products found.</p>;
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCardView
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}

      {isLoading && products.length === 0 && (
        <>
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="product-card skeleton-card" />
          ))}
        </>
      )}
    </div>
  );
}

export default ProductListView;
