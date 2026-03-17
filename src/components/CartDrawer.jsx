import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import "./CartDrawer.css";

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, subtotal, itemCount } = useCart();
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div className="cart-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.div className="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }}>
            <div className="cart-drawer__header">
              <h2><ShoppingBag size={20} /> Your Cart <span className="cart-drawer__count">({itemCount})</span></h2>
              <button onClick={() => setCartOpen(false)} className="cart-drawer__close" aria-label="Close cart"><X size={20} /></button>
            </div>
            {items.length === 0 ? (
              <div className="cart-drawer__empty">
                <div className="cart-drawer__empty-icon"><ShoppingBag size={48} strokeWidth={1} /></div>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't found anything yet.</p>
                <Link to="/shop" className="cart-drawer__shop-btn" onClick={() => setCartOpen(false)}>Start Shopping <ArrowRight size={16} /></Link>
              </div>
            ) : (
              <>
                <div className="cart-drawer__items">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div key={`${item.id}-${item.color}`} className="cart-item" layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                        <img src={item.image} alt={item.name} className="cart-item__img" />
                        <div className="cart-item__details">
                          <h4>{item.name}</h4>
                          {item.color && <p className="cart-item__color">{item.color}</p>}
                          <div className="cart-item__bottom">
                            <div className="cart-item__qty">
                              <button onClick={() => updateQuantity(item.id, item.color, item.quantity - 1)}><Minus size={13} /></button>
                              <span>{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.color, item.quantity + 1)}><Plus size={13} /></button>
                            </div>
                            <span className="cart-item__price">{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        </div>
                        <button className="cart-item__remove" onClick={() => removeItem(item.id, item.color)} aria-label="Remove item"><Trash2 size={15} /></button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="cart-drawer__footer">
                  <div className="cart-drawer__subtotal"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                  <p className="cart-drawer__note">Shipping & taxes calculated at checkout</p>
                  <Link to="/checkout" className="cart-drawer__checkout-btn" onClick={() => setCartOpen(false)}>Proceed to Checkout <ArrowRight size={16} /></Link>
                  <button className="cart-drawer__continue" onClick={() => setCartOpen(false)}>Continue Shopping</button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
