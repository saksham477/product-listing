function FiltersView({
  searchQuery,
  selectedCategory,
  sortBy,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}) {
  return (
    <div className="filters-bar">
      <input
        type="text"
        className="filters-search"
        placeholder="Search products..."
        value={searchQuery}
        onChange={onSearchChange}
      />

      <select
        className="filters-select"
        value={selectedCategory}
        onChange={onCategoryChange}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat === "All" ? "All categories" : cat}
          </option>
        ))}
      </select>

      <select className="filters-select" value={sortBy} onChange={onSortChange}>
        <option value="">Sort by</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
        <option value="rating-desc">Rating: high to low</option>
      </select>
    </div>
  );
}

export default FiltersView;
