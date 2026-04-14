import { useState } from "react";

export default function Register({ onRegister, onSwitch }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (ev) => {
    ev.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) { setError("All fields are required."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }

    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("fashintel_users") || "[]");
      if (users.find(u => u.email === form.email)) {
        setError("An account with this email already exists.");
        setLoading(false);
        return;
      }
      const newUser = {
        id: Date.now().toString(),
        name: form.name,
        email: form.email,
        password: form.password,
        createdAt: new Date().toISOString(),
        outfitsGenerated: 0,
        savedOutfits: [],
        bodyPhoto: null,
        facePhoto: null,
        bodyShape: null,
        skinTone: null,
        faceShape: null,
      };
      users.push(newUser);
      localStorage.setItem("fashintel_users", JSON.stringify(users));
      onRegister(newUser);
    }, 800);
  };

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <div className="auth-visual-grid" />
        <div className="auth-brand">
          <div className="auth-brand-logo">Fash<span>Intel</span></div>
          <div className="auth-brand-tagline">Your Personal Style Intelligence</div>
          <div className="auth-visual-cards">
            {[
              { icon: "🎨", title: "Color Analysis", desc: "Find shades that suit your skin tone" },
              { icon: "👗", title: "Body Shape Styling", desc: "Flattering fits for your figure" },
              { icon: "🌟", title: "Occasion Dressing", desc: "Perfect looks for every event" },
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
          <div className="auth-form-title serif">Create account</div>
          <div className="auth-form-subtitle">Start your personal style journey today</div>

          {error && <div className="form-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="Priya Sharma" value={form.name} onChange={set("name")} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="min. 6 characters" value={form.password} onChange={set("password")} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="repeat password" value={form.confirm} onChange={set("confirm")} />
            </div>
            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Create Account — Free"}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?{" "}
            <button onClick={onSwitch}>Sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
}
