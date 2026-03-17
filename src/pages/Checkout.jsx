import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, CreditCard, Truck, ChevronRight, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";
import "./Checkout.css";

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [placed, setPlaced] = useState(false);

  const shipping = subtotal >= 5000 ? 0 : 149;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const handleSubmit = (e) => { e.preventDefault(); if (step < 3) { setStep(step + 1); } else { setPlaced(true); clearCart(); } };

  if (placed) {
    return (
      <div className="checkout__success">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="checkout__success-inner">
          <div className="checkout__success-icon"><Check size={40} /></div>
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase. Your order #LX-{Math.floor(Math.random() * 90000 + 10000)} has been placed successfully.</p>
          <p className="checkout__success-note">A confirmation email has been sent to your inbox.</p>
          <Link to="/shop" className="checkout__continue-btn">Continue Shopping</Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) return <div className="checkout__empty"><h2>Your cart is empty</h2><p>Add some items before checking out.</p><Link to="/shop" className="checkout__continue-btn">Shop Now</Link></div>;

  const steps = ["Shipping", "Payment", "Review"];

  return (
    <div className="checkout">
      <div className="checkout__header">
        <h1>Checkout</h1>
        <div className="checkout__steps">
          {steps.map((label, i) => (
            <div key={label} className={`checkout__step ${step > i + 1 ? "checkout__step--done" : ""} ${step === i + 1 ? "checkout__step--active" : ""}`}>
              <div className="checkout__step-num">{step > i + 1 ? <Check size={14} /> : i + 1}</div><span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="checkout__inner">
        <form className="checkout__form" onSubmit={handleSubmit}>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="checkout__section">
              <h2><Truck size={20} /> Shipping Information</h2>
              <div className="checkout__row"><div className="checkout__field"><label>First Name</label><input type="text" placeholder="Arjun" required /></div><div className="checkout__field"><label>Last Name</label><input type="text" placeholder="Sharma" required /></div></div>
              <div className="checkout__field"><label>Email Address</label><input type="email" placeholder="arjun@example.com" required /></div>
              <div className="checkout__field"><label>Phone Number</label><input type="tel" placeholder="+91 98765 43210" required /></div>
              <div className="checkout__field"><label>Address</label><input type="text" placeholder="42, MG Road, Indiranagar" required /></div>
              <div className="checkout__row"><div className="checkout__field"><label>City</label><input type="text" placeholder="Bangalore" required /></div><div className="checkout__field"><label>State</label><input type="text" placeholder="Karnataka" required /></div><div className="checkout__field"><label>PIN Code</label><input type="text" placeholder="560038" required /></div></div>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="checkout__section">
              <h2><CreditCard size={20} /> Payment Details</h2>
              <div className="checkout__field"><label>Card Number</label><input type="text" placeholder="4242 4242 4242 4242" required /></div>
              <div className="checkout__row"><div className="checkout__field"><label>Expiry</label><input type="text" placeholder="MM/YY" required /></div><div className="checkout__field"><label>CVV</label><input type="text" placeholder="123" required /></div></div>
              <div className="checkout__field"><label>Cardholder Name</label><input type="text" placeholder="Arjun Sharma" required /></div>
              <div className="checkout__secure"><Lock size={14} /> Your payment information is encrypted and secure</div>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="checkout__section">
              <h2>Order Review</h2>
              <div className="checkout__review-items">
                {items.map((item) => (
                  <div key={`${item.id}-${item.color}`} className="checkout__review-item">
                    <img src={item.image} alt={item.name} /><div><h4>{item.name}</h4>{item.color && <p>{item.color}</p>}<p>Qty: {item.quantity}</p></div><span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
          <div className="checkout__form-actions">
            {step > 1 && <button type="button" className="checkout__back-btn" onClick={() => setStep(step - 1)}>Back</button>}
            <button type="submit" className="checkout__next-btn">{step === 3 ? <><Lock size={16} /> Place Order &mdash; {formatPrice(total)}</> : <>Continue <ChevronRight size={16} /></>}</button>
          </div>
        </form>
        <div className="checkout__summary">
          <h3>Order Summary</h3>
          <div className="checkout__summary-items">
            {items.map((item) => (
              <div key={`${item.id}-${item.color}`} className="checkout__summary-item">
                <div className="checkout__summary-item-img"><img src={item.image} alt={item.name} /><span className="checkout__summary-item-qty">{item.quantity}</span></div>
                <div className="checkout__summary-item-info"><h4>{item.name}</h4>{item.color && <p>{item.color}</p>}</div><span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout__summary-totals">
            <div className="checkout__summary-row"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="checkout__summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            <div className="checkout__summary-row"><span>GST (18%)</span><span>{formatPrice(tax)}</span></div>
            <div className="checkout__summary-row checkout__summary-row--total"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          {shipping === 0 && <div className="checkout__free-ship-note"><Truck size={14} /> You qualified for free shipping!</div>}
        </div>
      </div>
    </div>
  );
}
