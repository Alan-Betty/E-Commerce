import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, Shield, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import products, { formatPrice } from "../data/products";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  if (!product) return <div className="pdp__not-found"><h2>Product not found</h2><Link to="/shop">Back to Shop</Link></div>;

  const handleColorChange = (color) => {
    setSelectedColor(color);
    if (product.colorImages && product.colorImages[color]) {
      const colorImageIndex = product.images.indexOf(product.colorImages[color]);
      if (colorImageIndex !== -1) {
        setSelectedImage(colorImageIndex);
      }
    }
  };

  const currentImage = product.colorImages && selectedColor ? (product.colorImages[selectedColor] || product.images[selectedImage]) : product.images[selectedImage];

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="pdp">
      <div className="pdp__breadcrumb"><div className="pdp__breadcrumb-inner"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/shop">Shop</Link><ChevronRight size={14} /><Link to={`/shop?category=${product.category}`}>{product.category}</Link><ChevronRight size={14} /><span>{product.name}</span></div></div>
      <div className="pdp__inner">
        <motion.div className="pdp__gallery" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div className="pdp__main-image">
            <img src={currentImage} alt={product.name} />
            {product.badge && <span className={`product-card__badge product-card__badge--${product.badge.toLowerCase().replace(" ", "-")}`}>{product.badge}</span>}
          </div>
          {product.images.length > 1 && <div className="pdp__thumbnails">{product.images.map((img, i) => <button key={i} className={`pdp__thumb ${selectedImage === i ? "pdp__thumb--active" : ""}`} onClick={() => setSelectedImage(i)}><img src={img} alt="" /></button>)}</div>}
        </motion.div>
        <motion.div className="pdp__info" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <p className="pdp__category">{product.category}</p>
          <h1>{product.name}</h1>
          <div className="pdp__rating"><div className="pdp__stars">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "#e2b97f" : "none"} stroke="#e2b97f" />)}</div><span>{product.rating}</span><span className="pdp__review-count">({product.reviews} reviews)</span></div>
          <div className="pdp__price">
            <span className="pdp__current-price">{formatPrice(product.price)}</span>
            {product.originalPrice && <><span className="pdp__original-price">{formatPrice(product.originalPrice)}</span><span className="pdp__discount">{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</span></>}
          </div>
          <p className="pdp__description">{product.description}</p>
          {product.colors.length > 0 && <div className="pdp__option"><h4>Color: <span>{selectedColor}</span></h4><div className="pdp__color-options">{product.colors.map((color) => <button key={color} className={`pdp__color-btn ${selectedColor === color ? "pdp__color-btn--active" : ""}`} onClick={() => handleColorChange(color)}>{color}</button>)}</div></div>}
          <div className="pdp__actions">
            <div className="pdp__qty"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button></div>
            <button className="pdp__add-btn" onClick={() => addItem(product, quantity, selectedColor)}><ShoppingBag size={18} /> Add to Cart &mdash; {formatPrice(product.price * quantity)}</button>
            <button className="pdp__wish-btn" aria-label="Wishlist"><Heart size={18} /></button>
          </div>
          <div className="pdp__perks"><div><Truck size={16} /> Free shipping over &#8377;5,000</div><div><RotateCcw size={16} /> 7-day easy returns</div><div><Shield size={16} /> 1-year warranty</div></div>
          <div className="pdp__tabs">
            <div className="pdp__tab-nav">{["description", "details", "reviews"].map((tab) => <button key={tab} className={`pdp__tab ${activeTab === tab ? "pdp__tab--active" : ""}`} onClick={() => setActiveTab(tab)}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>)}</div>
            <div className="pdp__tab-content">
              {activeTab === "description" && <p>{product.description}</p>}
              {activeTab === "details" && <ul><li>Sourced responsibly from Indian artisans</li><li>Designed for everyday versatility</li><li>Packaged with care using recycled materials</li><li>Satisfaction guaranteed or your money back</li></ul>}
              {activeTab === "reviews" && <p>{product.reviews} customers rated this {product.rating}/5 stars. Detailed reviews coming soon.</p>}
            </div>
          </div>
        </motion.div>
      </div>
      {related.length > 0 && <div className="pdp__related"><div className="pdp__related-inner"><h2>You Might Also Like</h2><div className="product-grid product-grid--4">{related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div></div></div>}
    </div>
  );
}
