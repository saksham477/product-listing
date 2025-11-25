import { Routes, Route } from "react-router-dom";
import LayoutView from "./views/LayoutView.jsx";
import ProductsPage from "./routes/ProductsPage.jsx";
import CartPage from "./routes/CartPage.jsx";

function App() {
  return (
    <LayoutView>
      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </LayoutView>
  );
}

export default App;
