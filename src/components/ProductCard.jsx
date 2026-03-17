import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import "./ProductCard.css";

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();
  return (
    <motion.div className="product-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: index * 0.08 }}>
      <div className="product-card__image-wrap">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
        {product.badge && <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase().replace(" ", "-")}`}>{product.badge}</span>}
        <div className="product-card__overlay">
          <button className="product-card__quick-btn" onClick={() => addItem(product, 1, product.colors?.[0] || null)} aria-label="Add to cart"><ShoppingBag size={16} /> Add to Cart</button>
        </div>
        <button className="product-card__wishlist" aria-label="Add to wishlist"><Heart size={16} /></button>
      </div>
      <div className="product-card__info">
        <p className="product-card__category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-card__name">{product.name}</Link>
        <div className="product-card__meta">
          <div className="product-card__rating"><Star size={13} fill="#e2b97f" stroke="#e2b97f" /><span>{product.rating}</span><span className="product-card__reviews">({product.reviews})</span></div>
          <div className="product-card__price">
            <span className="product-card__current">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="product-card__original">{formatPrice(product.originalPrice)}</span>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
