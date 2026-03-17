import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./LoginModal.css";

export default function LoginModal() {
  const { showLogin, setShowLogin, login, error, setError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const close = () => { setShowLogin(false); setError(""); setEmail(""); setPassword(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    login(email, password);
    setLoading(false);
  };

  const fillDemo = () => { setEmail("demo@luxe.in"); setPassword("demo123"); setError(""); };

  return (
    <AnimatePresence>
      {showLogin && (
        <>
          <motion.div
            className="login-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
          />
          {/* Centering wrapper — no transform conflict with framer-motion */}
          <div className="login-modal-wrap">
            <motion.div
              className="login-modal"
              role="dialog" aria-modal="true" aria-label="Sign in"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
              <button className="login-modal__close" onClick={close} aria-label="Close"><X size={18} /></button>
              <div className="login-modal__brand"><span className="login-modal__brand-icon">&#9672;</span> LUXE</div>
              <h2>Welcome Back</h2>
              <p className="login-modal__sub">Sign in to your account to continue shopping</p>
              {error && <div className="login-modal__error">{error}</div>}
              <form onSubmit={handleSubmit} className="login-modal__form">
                <div className="login-modal__field">
                  <label htmlFor="lm-email">Email Address</label>
                  <div className="login-modal__input-wrap">
                    <Mail size={16} className="login-modal__input-icon" />
                    <input id="lm-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                  </div>
                </div>
                <div className="login-modal__field">
                  <label htmlFor="lm-pass">Password</label>
                  <div className="login-modal__input-wrap">
                    <Lock size={16} className="login-modal__input-icon" />
                    <input id="lm-pass" type={showPass ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                    <button type="button" className="login-modal__toggle-pass" onClick={() => setShowPass(!showPass)} aria-label={showPass ? "Hide password" : "Show password"}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="login-modal__submit" disabled={loading}>
                  {loading ? <span className="login-modal__spinner" /> : <><LogIn size={16} /> Sign In</>}
                </button>
              </form>
              <div className="login-modal__divider"><span>or</span></div>
              <button className="login-modal__demo-btn" onClick={fillDemo} type="button">
                <Sparkles size={15} /> Fill demo credentials
              </button>
              <p className="login-modal__note">
                This is a <strong>mock login</strong> for demo purposes. Session clears on refresh.
              </p>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

