import { useMemo } from "react";
import { useCartContext } from "../context/CartContext.jsx";
import { calculateCartTotals } from "../models/cartModel.js";

function useCartController() {
  const { items, addToCart, removeFromCart, clearCart } = useCartContext();

  const { totalItems, totalPrice } = useMemo(
    () => calculateCartTotals(items),
    [items]
  );

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart,
  };
}

export default useCartController;
