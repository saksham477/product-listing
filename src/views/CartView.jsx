function CartView({
  items,
  totalItems,
  totalPrice,
  removeFromCart,
  clearCart,
}) {
  return (
    <section className="page page-cart">
      <header className="page-header">
        <h1 className="page-title">Your Cart</h1>
        <p className="page-subtitle">
          {totalItems === 0
            ? "Your cart is empty."
            : `${totalItems} item${totalItems > 1 ? "s" : ""} in cart`}
        </p>
      </header>

      {totalItems === 0 ? (
        <p className="empty-text">Start adding some products!</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.product.id} className="cart-item">
                <div className="cart-item-main">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="cart-item-image"
                  />
                  <div>
                    <h2 className="cart-item-title">{item.product.title}</h2>
                    <p className="cart-item-qty">
                      Qty: {item.quantity} × ${item.product.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <span className="cart-item-subtotal">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    type="button"
                    className="cart-remove-button"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <div>
              <span className="cart-summary-label">Total:</span>
              <span className="cart-summary-value">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              className="cart-clear-button"
              onClick={clearCart}
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default CartView;
