import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchAllProducts } from "../services/productService.js";
import useInfiniteScroll from "../hooks/useInfiniteScroll.js";

function useProductsController() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");
  const [visibleCount, setVisibleCount] = useState(16);

  // Fetch products once on mount
  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        setIsLoading(true);
        const data = await fetchAllProducts();
        if (isMounted) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load products");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  // Categories derived from products (Model → UI filter options)
  const categories = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  // Filter + sort pipeline
  const filteredAndSorted = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const hasMore = filteredAndSorted.length > visibleCount;

  const visibleProducts = useMemo(
    () => filteredAndSorted.slice(0, visibleCount),
    [filteredAndSorted, visibleCount]
  );

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 12);
  }, []);

  const { sentinelRef } = useInfiniteScroll(loadMore, hasMore, isLoading);

  // Handlers (Controller logic for user input)
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setVisibleCount(16); // reset pagination when filters change
  };

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
    setVisibleCount(16);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setVisibleCount(16);
  };

  return {
    isLoading,
    error,
    products: visibleProducts,
    totalProducts: filteredAndSorted.length,
    searchQuery,
    selectedCategory,
    sortBy,
    categories,
    onSearchChange: handleSearchChange,
    onCategoryChange: handleCategoryChange,
    onSortChange: handleSortChange,
    sentinelRef,
  };
}

export default useProductsController;
