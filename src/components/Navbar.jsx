import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  User,
  Heart,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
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
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") !== "light"
  );

  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
      setSearchOpen(false);
      setSearchQuery("");
      setMobileOpen(false);
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "All" },
    { to: "/shop?category=Ethnic Wear", label: "Ethnic Wear" },
    { to: "/shop?category=Western", label: "Western" },
    { to: "/shop?category=Accessories", label: "Accessories" },
  ];

  const isActiveLink = (to) => {
    const [path, query = ""] = to.split("?");
    return (
      location.pathname === path &&
      location.search === (query ? `?${query}` : "")
    );
  };

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div className="announcement-bar">
        Free shipping on orders over &#8377;5,000 &mdash; Use code{" "}
        <strong>WELCOME15</strong> for 15% off
      </div>

      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__inner">
          <button
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            type="button"
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-icon">&#9672;</span> LUXE
          </Link>

          <div
            className={`navbar__mobile-overlay ${
              mobileOpen ? "navbar__mobile-overlay--open" : ""
            }`}
          >
            <button
              className="navbar__mobile-overlay-close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              type="button"
            >
              <X size={24} />
            </button>

            <ul className="navbar__mobile-links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={`navbar__link ${
                      isActiveLink(link.to) ? "navbar__link--active" : ""
                    }`}
                    onClick={handleMobileNavClick}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className={`navbar__link ${
                    isActiveLink(link.to) ? "navbar__link--active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="navbar__mode-switcher">
            <button
              className="navbar__action"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleDarkMode}
              type="button"
            >
              {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>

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

                <button
                  type="submit"
                  className="navbar__action"
                  aria-label="Submit search"
                >
                  <Search size={17} />
                </button>

                <button
                  type="button"
                  className="navbar__action"
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery("");
                  }}
                >
                  <X size={17} />
                </button>
              </form>
            ) : (
              <button
                className="navbar__action"
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                type="button"
              >
                <Search size={19} />
              </button>
            )}

            <button
              className="navbar__action"
              aria-label="Wishlist"
              type="button"
            >
              <Heart size={19} />
            </button>

            {user ? (
              <div className="navbar__user-menu">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="navbar__avatar"
                />
                <div className="navbar__user-dropdown">
                  <span className="navbar__user-name">{user.name}</span>
                  <span className="navbar__user-email">{user.email}</span>
                  <button
                    onClick={logout}
                    className="navbar__logout-btn"
                    type="button"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                className="navbar__action"
                aria-label="Account"
                onClick={() => setShowLogin(true)}
                type="button"
              >
                <User size={19} />
              </button>
            )}

            <button
              className="navbar__action navbar__cart-btn"
              onClick={toggleCart}
              aria-label="Cart"
              type="button"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="navbar__cart-count">{itemCount}</span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}