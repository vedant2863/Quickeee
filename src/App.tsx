import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Checkout from "./pages/Checkout";
import Coupons from "./pages/Coupons";
import OrderSuccess from "./pages/OrderSuccess";
import ProductListing from "./pages/ProductListing/ProductListing";
import ShoppingBag from "./pages/ShoppingBag/ShoppingBag";

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ProductListing />} />
            <Route path="/bag" element={<ShoppingBag />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
