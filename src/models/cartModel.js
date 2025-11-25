export function createCartItem(product, quantity = 1) {
  return {
    product,
    quantity,
  };
}

export function calculateCartTotals(items) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return { totalItems, totalPrice };
}
