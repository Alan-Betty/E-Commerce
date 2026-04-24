import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, User, Heart, LogOut } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { itemCount, toggleCart } = useCart();
  const { user, logout, setShowLogin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);
  const prevLocationRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on location change using useLayoutEffect to avoid cascading renders
  useLayoutEffect(() => {
    if (prevLocationRef.current && prevLocationRef.current !== location.pathname + location.search) {
      setMobileOpen(false);
    }
    prevLocationRef.current = location.pathname + location.search;
  }, [location]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "All" },
    { to: "/shop?category=Ethnic Wear", label: "Ethnic Wear" },
    { to: "/shop?category=Western", label: "Western" },
    { to: "/shop?category=Accessories", label: "Accessories" },
  ];

  return (
    <>
      <div className="announcement-bar">
        Free shipping on orders over &#8377;5,000 &mdash; Use code <strong>WELCOME15</strong> for 15% off
      </div>
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__inner">
          <button
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-icon">&#9672;</span> LUXE
          </Link>

          {/* Mobile  rendered as sibling so z-index works correctly */}
          <div className={`navbar__mobile-overlay ${mobileOpen ? "navbar__mobile-overlay--open" : ""}`}>
            <button
              className="navbar__mobile-overlay-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
            <ul className="navbar__mobile-links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="navbar__link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={`navbar__link ${location.pathname === link.to && !location.search ? "navbar__link--active" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            {searchOpen ? (
              <form className="navbar__search-form" onSubmit={handleSearch}>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search clothing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="navbar__search-input"
                />
                <button type="submit" className="navbar__action" aria-label="Submit search">
                  <Search size={17} />
                </button>
                <button
                  type="button"
                  className="navbar__action"
                  aria-label="Close search"
                  onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                >
                  <X size={17} />
                </button>
              </form>
            ) : (
              <button className="navbar__action" aria-label="Search" onClick={() => setSearchOpen(true)}>
                <Search size={19} /> 
              </button>
            )}

            <button className="navbar__action" aria-label="Wishlist"><Heart size={19} /></button>

            {user ? (
              <div className="navbar__user-menu">
                <img src={user.avatar} alt={user.name} className="navbar__avatar" />
                <div className="navbar__user-dropdown">
                  <span className="navbar__user-name">{user.name}</span>
                  <span className="navbar__user-email">{user.email}</span>
                  <button onClick={logout} className="navbar__logout-btn">
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button className="navbar__action" aria-label="Account" onClick={() => setShowLogin(true)}>
                <User size={19} />
              </button>
            )}

            <button className="navbar__action navbar__cart-btn" onClick={toggleCart} aria-label="Cart">
              <ShoppingBag size={19} />
              {itemCount > 0 && <span className="navbar__cart-count">{itemCount}</span>}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
