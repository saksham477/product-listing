import useCartController from "../controllers/useCartController.js";
import CartView from "../views/CartView.jsx";

function CartPage() {
  const cartController = useCartController();

  return <CartView {...cartController} />;
}

export default CartPage;
