import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Mail, MapPin, Phone } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo"><span className="footer__logo-icon">&#9672;</span> LUXE</Link>
          <p className="footer__tagline">Curated essentials for modern India. Artisan craftsmanship meets timeless design.</p>
          <div className="footer__socials">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
          </div>
        </div>
        <div className="footer__col">
          <h4>Shop</h4>
          <Link to="/shop?category=Ethnic Wear">Ethnic Wear</Link>
          <Link to="/shop?category=Western">Western</Link>
          <Link to="/shop?category=Accessories">Accessories</Link>
          <Link to="/shop">New Arrivals</Link>
        </div>
        <div className="footer__col">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Sustainability</a>
          <a href="#">Press</a>
          <a href="#">Blog</a>
        </div>
        <div className="footer__col">
          <h4>Support</h4>
          <a href="#">Help Center</a>
          <a href="#">Shipping & Returns</a>
          <a href="#">Size Guide</a>
          <a href="#">Order Tracking</a>
          <a href="#">Contact Us</a>
        </div>
        <div className="footer__col footer__contact">
          <h4>Get in Touch</h4>
          <p><Mail size={14} /> hello@luxestore.in</p>
          <p><Phone size={14} /> +91 98765 43210</p>
          <p><MapPin size={14} /> Bandra West, Mumbai 400050</p>
        </div>
      </div>
      <div className="footer__bottom">
        <p>&copy; 2026 LUXE. All rights reserved.</p>
        <div className="footer__bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
