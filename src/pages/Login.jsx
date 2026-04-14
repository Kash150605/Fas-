import { useState } from "react";

export default function Login({ onLogin, onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }

    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("fashintel_users") || "[]");
      const found = users.find(u => u.email === email && u.password === password);
      if (!found) { setError("Invalid credentials. Please try again."); setLoading(false); return; }
      onLogin(found);
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-grid" />
        <div className="auth-brand">
          <div className="auth-brand-logo">Fash<span>Intel</span></div>
          <div className="auth-brand-tagline">AI-Powered Personal Styling</div>
          <div className="auth-visual-cards">
            {[
              { icon: "✨", title: "Smart Outfit Matching", desc: "Based on your body & skin tone" },
              { icon: "🪞", title: "Virtual Try-On", desc: "See outfits on your photo" },
              { icon: "💄", title: "Hair & Accessories", desc: "Complete look styling" },
            ].map((c, i) => (
              <div className="auth-visual-card" key={i}>
                <div className="auth-vc-icon">{c.icon}</div>
                <div className="auth-vc-text">
                  <strong>{c.title}</strong>
                  <span>{c.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-inner">
          <div className="auth-form-title serif">Welcome back,</div>
          <div className="auth-form-subtitle">Sign in to your FashIntel account</div>

          {error && <div className="form-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?{" "}
            <button onClick={onSwitch}>Create one free</button>
          </div>
        </div>
      </div>
    </div>
  );
}
