import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ShopProvider, useShop } from "./context/ShopContext";
import { ProductsProvider } from "./context/ProductsContext";
import Home from "./pages/Home";
import Lips from "./pages/Lips";
import Bag from "./pages/Bag";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import "./App.css";
import "./shop.css";

function SiteNavbar() {
  const { bagCount, wishlist } = useShop();

  return (
    <header className="ovx-site-navbar">
      <Link to="/" className="ovx-wordmark">OVX<span>.</span></Link>
      <nav>
        <Link to="/">HOME</Link>
        <Link to="/lips">LIPS</Link>
        <a href="/#blush">BLUSH</a>
        <a href="/#mascara">MASCARA</a>
      </nav>
      <div className="ovx-nav-actions">
        <Link to="/wishlist" aria-label="Wishlist">
          ♡ <small>{wishlist.length}</small>
        </Link>
        <Link to="/bag" aria-label="Shopping bag">
          BAG <small>{bagCount}</small>
        </Link>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="ovx-site-footer">
      <Link to="/" className="ovx-wordmark">OVX<span>.</span></Link>
      <p>BEAUTY, REDEFINED.</p>
      <span>© 2026 OVX BEAUTY. ALL RIGHTS RESERVED.</span>
    </footer>
  );
}

function AppContent() {
  return (
    <>
      <SiteNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lips" element={<Lips />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/bag" element={<Bag />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <ProductsProvider>
          <AppContent />
        </ProductsProvider>
      </ShopProvider>
    </BrowserRouter>
  );
}

