import { Fragment } from "react";
import { Route, Routes } from "react-router-dom";
import ProductListPage from "./pages/productList";
import ProductDetailsPage from "./pages/productdetails";
import CartPage from "./pages/cartlist";
import HomePage from "./pages/homepage";
import CheckoutPage from "./pages/checkout";
import OrderSuccessPage from "./pages/OrderSuccessPage";






function App() {
  return (
    <Fragment>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/product-details/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />}/>
       <Route path="/order-success" element={<OrderSuccessPage />} />
      </Routes>
    </Fragment>
  );
}

export default App
