export default function Dashboard({ user, onLogout, onStartOutfit, onPairOutfit }) {
  const firstName = user.name.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const savedCount = (user.savedOutfits || []).length;
  const hasProfile = user.bodyShape && user.skinTone;

  return (
    <div className="dashboard">
      <nav className="nav">
        <div className="nav-brand">Fash<span>Intel</span></div>
        <div className="nav-right">
          <div className="nav-user">👤 {user.name}</div>
          <button className="btn-ghost" onClick={onLogout}>Sign out</button>
        </div>
      </nav>

      <div className="dashboard-hero">
        <div className="dashboard-hero-eyebrow">✦ Welcome to FashIntel</div>
        <h1 className="dashboard-hero-title">
          {greeting},<br /><em>{firstName}</em>
        </h1>
        <p className="dashboard-hero-sub">
          Your AI-powered personal stylist is ready. Discover outfits tailored to
          your body shape, skin tone, and the occasion — all in one place.
        </p>
      </div>

      <div className="dashboard-stats">
        {[
          { val: savedCount, label: "Saved Outfits" },
          { val: user.outfitsGenerated || 0, label: "Looks Generated" },
          { val: hasProfile ? "✓" : "—", label: "Style Profile" },
          { val: "∞", label: "Possibilities" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-workflows">
        <div className="workflow-card" onClick={onStartOutfit}>
          <div className="wf-icon">✨</div>
          <div className="wf-title serif">Select Your Outfit</div>
          <p className="wf-desc">
            Choose an occasion, upload your photos, and get AI-curated outfit
            suggestions based on your body shape, skin tone, and personal style.
          </p>
          <div className="wf-btn">Start styling →</div>
        </div>

        <div className="workflow-card" onClick={onPairOutfit}>
          <div className="wf-icon">👚</div>
          <div className="wf-title serif">Pair My Wardrobe</div>
          <p className="wf-desc">
            Confused about what goes together? Upload photos of your clothes and
            we'll tell you exactly how to pair them for the best combinations.
          </p>
          <div className="wf-btn">Upload clothes →</div>
        </div>

        <div className="workflow-card" style={{ cursor: "default" }}>
          <div className="wf-icon">🪞</div>
          <div className="wf-title serif">Saved Looks</div>
          <p className="wf-desc">
            {savedCount > 0
              ? `You have ${savedCount} saved outfit${savedCount > 1 ? "s" : ""}. Revisit your favourite AI-curated looks anytime.`
              : "Your saved looks will appear here after you generate and save outfits from the styling flow."}
          </p>
          <div className="wf-btn" style={{ color: "var(--muted)" }}>
            {savedCount > 0 ? `${savedCount} saved →` : "No saved looks yet"}
          </div>
        </div>
      </div>
    </div>
  );
}
