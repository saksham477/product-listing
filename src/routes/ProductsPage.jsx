import useProductsController from "../controllers/useProductsController.js";
import useCartController from "../controllers/useCartController.js";
import ProductsView from "../views/ProductsView.jsx";

function ProductsPage() {
  const productsController = useProductsController();
  const cartController = useCartController();

  return (
    <ProductsView
      {...productsController}
      onAddToCart={cartController.addToCart}
    />
  );
}

export default ProductsPage;
