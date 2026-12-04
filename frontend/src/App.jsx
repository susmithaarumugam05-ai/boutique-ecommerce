
import { useEffect, useState } from "react";
import { ShoppingCart, UserRound, ChevronDown } from "lucide-react";
import { CartProvider, useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";
import AdminProducts from "./pages/AdminProducts";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {
    const { user, logoutUser } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const { cartCount, fetchCartCount } = useCart();
    

    
                
     
const logout = () => {
    logoutUser();
    setProfileOpen(false);
    window.location.href = "/login";
};

    const closeMenu = () => setMenuOpen(false);

    return (
        
        <BrowserRouter>
            <div className="announcement-bar">
                Complimentary shipping on prepaid orders
                <span> • </span>
                Discover the ELEGANCE collection
            </div>

            <header className="main-header">
                <div className="header-inner">
                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                    <Link to="/" className="brand-logo" onClick={closeMenu}>
                        <span className="brand-name">ELEGANCE</span>
                        <span className="brand-tagline">THE BOUTIQUE EDIT</span>
                    </Link>

                    <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
                        <Link to="/" onClick={closeMenu}>Home</Link>
                        <Link to="/category/kurtis" onClick={closeMenu}>Kurtis</Link>
                        <Link to="/category/tops" onClick={closeMenu}>Tops</Link>
                        <Link to="/category/sarees" onClick={closeMenu}>Sarees</Link>
                        <Link to="/category/accessories" onClick={closeMenu}>Accessories</Link>
                        <Link to="/new-arrivals" onClick={closeMenu}>New Arrivals</Link>
                    </nav>

                    <div className="header-tools">
                       <a
    href="/?focusSearch=1#collection"
    className="header-icon"
    aria-label="Search"
>
    <span className="icon-search">⌕</span>
</a>

                        
<Link to="/cart" className="header-icon bag-link" aria-label="Shopping cart">
    <ShoppingCart size={22} strokeWidth={1.7} />
    {cartCount > 0 && (
        <span className="cart-count">{cartCount}</span>
    )}
</Link>

{user ? (
    <div className="profile-menu-wrapper">
        <button
            className="profile-icon-button"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-label="Profile menu"
        >
            <UserRound size={22} strokeWidth={1.7} />
            <ChevronDown size={14} />
        </button>

        {profileOpen && (
            <div className="profile-dropdown">
                <Link to="/profile" onClick={() => setProfileOpen(false)}>
                    My Profile
                </Link>

                <Link to="/orders" onClick={() => setProfileOpen(false)}>
                    My Orders
                </Link>

                <button onClick={logout}>
                    Logout
                </button>
            </div>
        )}
    </div>
) : (
    <Link to="/login" className="header-text-button">
        Sign In
    </Link>
)}

                        
                    </div>
                </div>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Products />} />
                    <Route path="/category/:categoryName" element={<Products />} />
                    <Route path="/new-arrivals" element={<Products />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/products/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/dashboard" element={<CustomerDashboard />} />

                    <Route
                        path="/admin"
                        element={
                            user?.role === "admin"
                                ? <AdminDashboard />
                                : <Navigate to="/login" />
                        }
                    />
                    <Route
    path="/admin/products"
    element={
        user?.role === "admin"
            ? <AdminProducts />
            : <Navigate to="/login" />
    }
/>
                </Routes>
            </main>

            <footer className="site-footer">
                <div className="footer-main">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">ELEGANCE</Link>
                        <p>
                            Thoughtfully selected styles, timeless details
                            and a little elegance in every moment.
                        </p>
                        <div className="social-links">
                            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h3>EXPLORE</h3>
                        <Link to="/">Home</Link>
                        <Link to="/new-arrivals">New Arrivals</Link>
                        <Link to="/category/kurtis">Kurtis</Link>
                        <Link to="/category/sarees">Sarees</Link>
                    </div>

                    <div className="footer-column">
                        <h3>HELP & SUPPORT</h3>
                        <a href="mailto:hello@eleganceboutique.example">Contact Us</a>
                        <span>Shipping Information</span>
                        <span>Returns & Exchanges</span>
                        <span>Frequently Asked Questions</span>
                    </div>

                    <div className="footer-column">
                        <h3>MY ACCOUNT</h3>
                        {!user && <Link to="/login">Sign In</Link>}
                        <Link to="/orders">My Orders</Link>
                        <Link to="/profile">My Profile</Link>
                        {user?.role === "admin" && <Link to="/admin">Admin Dashboard</Link>}
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 ELEGANCE Boutique. All rights reserved.</span>
                    <span>THE BOUTIQUE EDIT</span>
                </div>
            </footer>
        </BrowserRouter>
         
    );
}

export default App;
