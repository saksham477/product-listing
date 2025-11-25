Product Listing Web Application (MVC Architecture)

A responsive, component-based product listing web application built using React and structured using the MVC architectural pattern.
The application includes search, filtering, sorting, infinite scrolling, cart management, and light/dark theme functionality.

Features
1.Core Functionality
1.1. Fetches products from a public API (DummyJSON).
1.2. Displays products in a responsive grid layout.
1.3. Search by product name.
1.4. Category-based filtering.
1.5. Sorting by price or rating.
1.6. Infinite scroll for seamless product browsing.

2.Cart System
2.1. Add products to cart.
2.2. Remove items from cart.
2.3. Clear entire cart.
2.4. Automatic calculation of total items and total price.

3.Theming
3.1. Light and dark theme support.
3.2. User preference stored in local storage.

4.Architecture
4.1. Fully structured using the Model-View-Controller (MVC) pattern.4.2. Models define data shapes.
4.3. Controllers contain business logic and state.
4.4. Views render the UI.
4.5. Services encapsulate API logic.
4.6. React Router manages application routes.

Tech Stack
Layer Technology
Frontend Framework React with Vite
Styling External CSS (global.css)
Architecture MVC (Models, Views, Controllers)
Routing React Router
State Management React Context (Cart, Theme)
API DummyJSON Product API

Project Structure (MVC)
src/
models/
productModel.js
cartModel.js

controllers/
useProductsController.js
useCartController.js

views/
LayoutView.jsx
HeaderView.jsx
ProductsView.jsx
CartView.jsx
ProductListView.jsx
ProductCardView.jsx
FiltersView.jsx

services/
productService.js

routes/
ProductsPage.jsx
CartPage.jsx

context/
CartContext.jsx
ThemeContext.jsx

hooks/
useInfiniteScroll.js

styles/
global.css

App.jsx
main.jsx

MVC Breakdown in React

Although React is inherently component-driven, this project adopts MVC principles through clear separation:

Model
Handles the definition and shaping of product and cart data.

View
Contains presentational components responsible for rendering UI.
Views receive all data and actions as props.

Controller
Implemented via custom hooks.
Manages state, API integration, business logic, filtering, sorting, and pagination.

Services
Encapsulate API requests, ensuring controllers are not tied to HTTP logic.

Routes
Map URLs to controllers and views.

This structure provides high maintainability and clear separation of concerns.

Installation and Setup

Clone the repository:

git clone https://github.com/saksham477/product-listing.git
cd product-listing

Install dependencies:

npm install

Start the development server:

npm run dev

Open the application in your browser:

http://localhost:5173

API Reference

The application uses the DummyJSON Products API:

https://dummyjson.com/products?limit=100

This API provides product information including images, descriptions, ratings, categories, and pricing.

Theming Overview

The theme state is stored in a dedicated ThemeContext.

The selected theme is applied to the root element as a data-theme attribute.

CSS variables (:root) update colors based on the current theme.

The theme selection persists using localStorage.

Infinite Scroll Implementation

Implemented using the IntersectionObserver API.

A hidden sentinel element triggers loading when scrolled into view.

Additional products are appended incrementally, enhancing user experience and performance.

License

This project is created for academic and demonstration purposes. You may use or modify it according to your project requirements.
