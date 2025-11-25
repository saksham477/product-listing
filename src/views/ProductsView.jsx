import FiltersView from "./FiltersView.jsx";
import ProductListView from "./ProductListView.jsx";

function ProductsView({
  isLoading,
  error,
  products,
  totalProducts,
  searchQuery,
  selectedCategory,
  sortBy,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  sentinelRef,
  onAddToCart,
}) {
  return (
    <section className="page page-products">
      <header className="page-header">
        <h1 className="page-title">Products</h1>
        <p className="page-subtitle">
          Showing {products.length} of {totalProducts} products
        </p>
      </header>

      <FiltersView
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortBy={sortBy}
        categories={categories}
        onSearchChange={onSearchChange}
        onCategoryChange={onCategoryChange}
        onSortChange={onSortChange}
      />

      {error && <p className="error-text">{error}</p>}

      <ProductListView
        products={products}
        isLoading={isLoading}
        onAddToCart={onAddToCart}
      />

      <div ref={sentinelRef} className="infinite-sentinel" />

      {isLoading && products.length > 0 && (
        <p className="loading-more-text">Loading more products...</p>
      )}
    </section>
  );
}

export default ProductsView;
