export async function callClaude(prompt, systemPrompt = "") {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt || "You are FashIntel, a professional fashion stylist AI. Be specific, practical, and stylish. Format your responses clearly with sections using ** for bold headings.",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await response.json();
  return data.content?.map(b => b.text || "").join("\n") || "Unable to generate suggestions right now.";
}

export async function callClaudeWithImages(textPrompt, images, systemPrompt = "") {
  const imageBlocks = images
    .filter(img => img.data && img.type)
    .map(img => ({
      type: "image",
      source: { type: "base64", media_type: img.type, data: img.data },
    }));

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt || "You are FashIntel, a professional fashion stylist AI. Analyze the photos provided and give detailed, actionable fashion advice.",
      messages: [{
        role: "user",
        content: [
          ...imageBlocks,
          { type: "text", text: textPrompt },
        ],
      }],
    }),
  });
  const data = await response.json();
  return data.content?.map(b => b.text || "").join("\n") || "Unable to analyze photos right now.";
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
