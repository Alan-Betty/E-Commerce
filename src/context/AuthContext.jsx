import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext();

const MOCK_USERS = [
  { email: "demo@luxe.in", password: "demo123", name: "Arjun Sharma", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { email: "priya@luxe.in", password: "priya123", name: "Priya Kapoor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null on every refresh = mock logout on refresh
  const [showLogin, setShowLogin] = useState(false);
  const [error, setError] = useState("");

  const login = useCallback((email, password) => {
    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (found) {
      setUser({ name: found.name, email: found.email, avatar: found.avatar });
      setShowLogin(false);
      setError("");
      return true;
    }
    setError("Invalid email or password. Try demo@luxe.in / demo123");
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, showLogin, setShowLogin, error, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
