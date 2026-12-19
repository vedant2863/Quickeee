import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import Checkout from './pages/Checkout/Checkout'
import Coupons from './pages/Coupons/Coupons'
import OrderSuccess from './pages/OrderSuccess/OrderSuccess'
import ProductListing from './pages/ProductListing/ProductListing'
import ShoppingBag from './pages/ShoppingBag/ShoppingBag'

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 pb-28 sm:pb-24">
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
  )
}

export default App
