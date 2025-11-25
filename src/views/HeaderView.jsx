import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import useCartController from "../controllers/useCartController.js";

function HeaderView() {
  const { theme, toggleTheme } = useTheme();
  const { totalItems } = useCartController();

  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="app-logo">
          Product Listing
        </Link>

        <nav className="app-nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              "app-nav-link" + (isActive ? " app-nav-link-active" : "")
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              "app-nav-link" + (isActive ? " app-nav-link-active" : "")
            }
          >
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>

          <button
            type="button"
            className="theme-toggle-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☾" : "☀"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default HeaderView;
