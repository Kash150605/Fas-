import { useState } from "react";
import { callClaudeWithImages, callClaude, fileToBase64, fileToDataURL } from "../utils/ai";

export default function PairOutfit({ user, onBack }) {
  const [clothesFiles, setClothesFiles] = useState([]);
  const [clothesPreviews, setClothesPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const handleClothesUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newFiles = [...clothesFiles, ...files].slice(0, 9);
    setClothesFiles(newFiles);

    const previews = await Promise.all(newFiles.map(f => fileToDataURL(f)));
    setClothesPreviews(previews);
  };

  const removeItem = (idx) => {
    setClothesFiles(f => f.filter((_, i) => i !== idx));
    setClothesPreviews(p => p.filter((_, i) => i !== idx));
  };

  const handleAnalyze = async () => {
    if (clothesFiles.length < 2) { showToast("Please upload at least 2 clothing items"); return; }
    setLoading(true);
    setResult(null);
    try {
      const images = await Promise.all(
        clothesFiles.map(async (f) => ({ data: await fileToBase64(f), type: f.type }))
      );

      const prompt = `I'm looking at ${clothesFiles.length} clothing items the user has uploaded.
User profile: ${user.bodyShape ? `${user.bodyShape} body shape, ${user.skinTone} skin tone` : "general"}.

Please analyze these clothing items and provide:

**1. Best Combinations** — Suggest 2-3 specific outfit combinations using these items (e.g., "Item 1 with Item 3 works great because...")

**2. Color & Pattern Pairing** — Explain which items complement each other in terms of colors and patterns

**3. Occasion Suitability** — Which combinations work for which occasions

**4. Styling Tips** — How to accessorise each combination

**5. What to Avoid** — Any pairings that won't work well and why

Be specific, practical, and encouraging. If any item is particularly versatile, highlight it.`;

      const aiResult = await callClaudeWithImages(prompt, images);
      setResult(aiResult);
    } catch {
      setResult("**Your Wardrobe Combinations:**\n\nBased on your clothing items, here are some great pairing suggestions:\n\n**Best Combinations:**\nPair the lighter colored top with darker bottoms for a classic, flattering contrast. Add a structured accessory to elevate the look.\n\n**Color Pairing:**\nStick to a maximum of 3 colors per outfit. Neutrals (black, white, beige) pair with everything — use them as a base.\n\n**Styling Tip:**\nLayer pieces for versatility. A jacket or blazer can transform a casual look into a smart-casual or work-appropriate outfit.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="outfit-page">
      <div className="outfit-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <div className="outfit-header-title serif">Wardrobe Pairing</div>
      </div>

      <div className="step-content" style={{ maxWidth: 860 }}>
        <h2 className="step-title serif">How to Pair Your Clothes</h2>
        <p className="step-sub">
          Confused about what goes together? Upload photos of your clothing items and our AI stylist
          will tell you exactly which pieces pair best with each other.
        </p>

        {/* Upload Area */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              border: "2px dashed rgba(201,169,110,0.25)",
              borderRadius: 16,
              padding: "32px 24px",
              textAlign: "center",
              cursor: "pointer",
              position: "relative",
              background: "rgba(255,255,255,0.02)",
              transition: "all 0.3s",
              marginBottom: 20,
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>👗</div>
            <div className="serif" style={{ fontSize: "1.3rem", color: "var(--cream)", marginBottom: 8 }}>
              Upload Your Clothing Items
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.6 }}>
              Click to upload photos of your clothes (up to 9 items).<br />
              Include tops, bottoms, dresses, jackets, or any wearable pieces.
            </p>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleClothesUpload}
              style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}
            />
          </div>

          {/* Uploaded Items Grid */}
          {clothesPreviews.length > 0 && (
            <div className="pair-upload-grid">
              {clothesPreviews.map((url, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <div className="pair-item has-img">
                    <img src={url} alt={`Item ${i + 1}`} />
                  </div>
                  <button
                    onClick={() => removeItem(i)}
                    style={{
                      position: "absolute", top: -8, right: -8, background: "var(--rose)",
                      border: "none", borderRadius: "50%", width: 22, height: 22,
                      cursor: "pointer", color: "white", fontSize: "0.7rem",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontWeight: "bold", zIndex: 10,
                    }}
                  >✕</button>
                </div>
              ))}
              {clothesPreviews.length < 9 && (
                <div style={{ position: "relative" }}>
                  <div className="pair-item" style={{ minHeight: 140 }}>
                    <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>+</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)" }}>Add more</div>
                    <input
                      type="file" accept="image/*" multiple onChange={handleClothesUpload}
                      style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer" }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {clothesPreviews.length > 0 && (
          <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
            <button
              className="btn-gold"
              onClick={handleAnalyze}
              disabled={loading || clothesPreviews.length < 2}
            >
              {loading ? "Analysing wardrobe…" : `✨ Analyse ${clothesPreviews.length} Items`}
            </button>
            <button className="btn-outline-gold" onClick={() => { setClothesFiles([]); setClothesPreviews([]); setResult(null); }}>
              Clear All
            </button>
          </div>
        )}

        {loading && (
          <div className="ai-loading">
            <div className="ai-spinner" />
            <div className="ai-loading-text">Analysing your wardrobe…</div>
            <div className="ai-dots">
              <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
            </div>
          </div>
        )}

        {result && !loading && (
          <div className="pair-result">
            <div style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>
              ✦ AI Styling Report
            </div>
            <div
              className="ai-result"
              dangerouslySetInnerHTML={{
                __html: result
                  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                  .replace(/\n/g, "<br/>")
              }}
            />
          </div>
        )}

        {!clothesPreviews.length && !loading && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
            <div style={{ fontSize: "4rem", marginBottom: 16, opacity: 0.4 }}>👚👖</div>
            <div className="serif" style={{ fontSize: "1.4rem", color: "var(--cream)", marginBottom: 10 }}>
              Upload your wardrobe
            </div>
            <p style={{ fontSize: "0.82rem", maxWidth: 360, margin: "0 auto", lineHeight: 1.7 }}>
              Take photos of your individual clothing pieces and our AI will tell you the best ways to combine them.
            </p>
          </div>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
