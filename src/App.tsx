import { BrowserRouter, Route, Routes } from "react-router-dom";
import Checkout from "./pages/Checkout";
import Coupons from "./pages/Coupons";
import OrderSuccess from "./pages/OrderSuccess";
import ProductListing from "./pages/ProductListing";
import ShoppingBag from "./pages/ShoppingBag";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/bag" element={<ShoppingBag />} />
        <Route path="/coupons" element={<Coupons />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
