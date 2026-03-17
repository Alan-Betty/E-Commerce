import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Truck, Shield, RefreshCw, Headphones, Star, ChevronRight } from "lucide-react";
import ProductCard from "../components/ProductCard";
import products, { categories } from "../data/products";
import "./Home.css";

const featured = products.filter((p) => p.badge === "Best Seller" || p.badge === "New").slice(0, 4);
const trending = products.slice(0, 8);

const perks = [
  { icon: <Truck size={24} />, title: "Free Shipping", desc: "On orders over \u20B95,000" },
  { icon: <RefreshCw size={24} />, title: "Easy Returns", desc: "7-day return policy" },
  { icon: <Shield size={24} />, title: "Secure Payment", desc: "UPI, Cards & COD" },
  { icon: <Headphones size={24} />, title: "24/7 Support", desc: "Dedicated customer care" },
];

const testimonials = [
  { name: "Priya S.", text: "The quality of the Kashmiri shawl is unmatched. Every stitch tells a story. LUXE is now my go-to for thoughtful gifts.", rating: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { name: "Arjun K.", text: "Fast shipping to Bangalore, gorgeous packaging, and the Anarkali suit is absolutely stunning. Paisa vasool!", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { name: "Meera R.", text: "I love that they support Indian artisans. The block-print shirt is heavenly comfortable and gets compliments everywhere I go.", rating: 5, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero__bg"><img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&q=80" alt="Hero" /><div className="hero__overlay" /></div>
        <motion.div className="hero__content" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <span className="hero__label">Festive Collection 2026</span>
          <h1>Discover India's<br /><span>Finest Fashion</span></h1>
          <p>Curated clothing from India's best artisans. Handcrafted with love, shipped to your doorstep.</p>
          <div className="hero__actions">
            <Link to="/shop" className="hero__btn hero__btn--primary">Shop Now <ArrowRight size={18} /></Link>
            <Link to="/shop?category=Ethnic Wear" className="hero__btn hero__btn--secondary">Explore Ethnic Wear</Link>
          </div>
        </motion.div>
      </section>

      <section className="perks">
        <div className="perks__inner">
          {perks.map((perk, i) => (
            <motion.div key={perk.title} className="perk" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="perk__icon">{perk.icon}</div>
              <h4>{perk.title}</h4>
              <p>{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div className="section__header">
            <div><span className="section__label">Handpicked</span><h2>Featured Products</h2></div>
            <Link to="/shop" className="section__view-all">View All <ChevronRight size={16} /></Link>
          </div>
          <div className="product-grid product-grid--4">{featured.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__inner">
          <div className="section__header section__header--center"><div><span className="section__label">Browse</span><h2>Shop by Category</h2></div></div>
          <div className="categories-grid">
            {categories.map((cat, i) => (
              <motion.div key={cat.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link to={`/shop?category=${cat.name}`} className="category-card">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                  <div className="category-card__overlay"><h3>{cat.name}</h3><span>{cat.count} Products</span></div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="promo-banner">
        <div className="promo-banner__bg"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=80" alt="Promotion" /><div className="promo-banner__overlay" /></div>
        <motion.div className="promo-banner__content" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="promo-banner__label">Limited Time</span>
          <h2>Up to 40% Off Festive Essentials</h2>
          <p>Refresh your wardrobe with handcrafted pieces at unbeatable prices.</p>
          <Link to="/shop" className="hero__btn hero__btn--primary">Shop the Sale <ArrowRight size={18} /></Link>
        </motion.div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div className="section__header">
            <div><span className="section__label">What's Hot</span><h2>Trending Now</h2></div>
            <Link to="/shop" className="section__view-all">View All <ChevronRight size={16} /></Link>
          </div>
          <div className="product-grid product-grid--4">{trending.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__inner">
          <div className="section__header section__header--center"><div><span className="section__label">Reviews</span><h2>What Our Customers Say</h2></div></div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} className="testimonial" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <div className="testimonial__stars">{[...Array(t.rating)].map((_, j) => <Star key={j} size={15} fill="#e2b97f" stroke="#e2b97f" />)}</div>
                <p>"{t.text}"</p>
                <div className="testimonial__author"><img src={t.avatar} alt={t.name} /><span>{t.name}</span></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <motion.div className="newsletter__inner" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2>Stay in the Loop</h2>
          <p>Subscribe for exclusive offers, new arrivals, and 10% off your next order.</p>
          <form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" />
            <button type="submit">Subscribe</button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
