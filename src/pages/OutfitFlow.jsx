import { useState } from "react";
import { callClaude, callClaudeWithImages, fileToBase64, fileToDataURL } from "../utils/ai";

const OCCASIONS = [
  { id: "wedding", icon: "💍", name: "Wedding", desc: "Guest or ceremony" },
  { id: "work", icon: "💼", name: "Work / Office", desc: "Professional setting" },
  { id: "casual", icon: "☕", name: "Casual Day Out", desc: "Relaxed everyday look" },
  { id: "party", icon: "🎉", name: "Party / Nightout", desc: "Evening celebrations" },
  { id: "date", icon: "🌹", name: "Date Night", desc: "Romantic & elegant" },
  { id: "festive", icon: "🪔", name: "Festive / Puja", desc: "Traditional occasions" },
  { id: "beach", icon: "🏖️", name: "Beach / Resort", desc: "Vacation & travel" },
  { id: "gym", icon: "🏋️", name: "Gym / Sports", desc: "Active & sporty" },
  { id: "formal", icon: "🎩", name: "Formal Event", desc: "Gala, dinner, awards" },
  { id: "brunch", icon: "🥂", name: "Brunch / Lunch", desc: "Daytime social" },
  { id: "college", icon: "🎓", name: "College / Campus", desc: "Student life" },
  { id: "travel", icon: "✈️", name: "Travel / Airport", desc: "Comfortable chic" },
];

const OUTFIT_DATA = {
  wedding: [
    { name: "Floral Anarkali Suit", tags: ["Traditional", "Elegant"], badge: "Perfect Match", note: "A-line silhouette elongates the figure; soft floral prints add grace.", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", similar: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80"] },
    { name: "Silk Saree Drape", tags: ["Luxury", "Classic"], badge: "Trending", note: "Silk drape with contrast blouse — timeless and sophisticated.", img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80"] },
    { name: "Indo-Western Lehenga", tags: ["Fusion", "Modern"], badge: "Popular", note: "Fusion lehenga with crop top — modern take on tradition.", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80"] },
    { name: "Embroidered Kurta Set", tags: ["Semi-formal", "Comfortable"], note: "Light embroidery on cotton — elegant yet breathable.", img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80"] },
    { name: "Chanderi Palazzo Set", tags: ["Minimalist", "Elegant"], note: "Chanderi fabric with palazzo trousers — fluid and graceful.", img: "https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80"] },
    { name: "Chiffon Gown", tags: ["Western", "Glamorous"], badge: "Alternative", note: "Flowy chiffon gown in pastel — western alternative for wedding guest.", img: "https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=400&q=80", similar: ["https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80"] },
  ],
  work: [
    { name: "Tailored Blazer + Trousers", tags: ["Professional", "Sharp"], badge: "Perfect Match", note: "Structured blazer in neutral tones — authoritative and polished.", img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&q=80", similar: ["https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80"] },
    { name: "Formal Salwar Kameez", tags: ["Ethnic", "Smart"], badge: "Classic", note: "Crisp cotton salwar in muted tones — professional with Indian flair.", img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80"] },
    { name: "Pencil Skirt + Blouse", tags: ["Western", "Elegant"], note: "Pencil skirt with a tucked-in blouse — sharp and feminine.", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80", similar: ["https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80"] },
    { name: "Shirt Dress", tags: ["Easy", "Modern"], note: "Structured shirt dress with belt — effortless office chic.", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80", similar: ["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80"] },
  ],
  casual: [
    { name: "Relaxed Denim + Printed Top", tags: ["Easy", "Fun"], badge: "Perfect Match", note: "Straight-leg denim with a vibrant printed top — effortlessly cool.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", similar: ["https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80"] },
    { name: "Linen Co-ord Set", tags: ["Breezy", "Trendy"], badge: "Trending", note: "Matching linen set in earthy tones — minimal and chic.", img: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Flowy Maxi Dress", tags: ["Feminine", "Relaxed"], note: "Floral maxi dress — comfortable and pretty for day outings.", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80", similar: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Kurti + Palazzos", tags: ["Indian", "Casual"], note: "Relaxed kurti with wide-leg palazzos — easy Indian casual.", img: "https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80"] },
  ],
  party: [
    { name: "Sequin Mini Dress", tags: ["Glam", "Bold"], badge: "Perfect Match", note: "All-over sequin in gold or black — instant statement for any party.", img: "https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Velvet Bodycon", tags: ["Luxe", "Fitted"], badge: "Trending", note: "Rich velvet hugs curves — perfect for nightclub or dinner party.", img: "https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=400&q=80", similar: ["https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80"] },
    { name: "Crop Top + Wide Trousers", tags: ["Chic", "Modern"], note: "Satin crop paired with flowy wide-leg pants — effortlessly cool.", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80", similar: ["https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80"] },
  ],
  date: [
    { name: "Wrap Midi Dress", tags: ["Feminine", "Romantic"], badge: "Perfect Match", note: "Wrap silhouette accentuates the waist — timeless and sensual.", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80", similar: ["https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Slip Satin Dress", tags: ["Minimal", "Sleek"], badge: "Trending", note: "Bias-cut satin slip — understated elegance for intimate dinners.", img: "https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80"] },
    { name: "Off-shoulder + A-line Skirt", tags: ["Playful", "Soft"], note: "Delicate off-shoulder top with A-line skirt — sweetly romantic.", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80", similar: ["https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80"] },
  ],
  festive: [
    { name: "Banarasi Saree", tags: ["Traditional", "Royal"], badge: "Perfect Match", note: "Rich Banarasi weave with zari border — quintessential festive wear.", img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80"] },
    { name: "Lehenga Choli", tags: ["Festive", "Vibrant"], badge: "Trending", note: "Bright lehenga with mirror work — perfect for Diwali or Navratri.", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80", similar: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80","https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80"] },
    { name: "Anarkali Suit", tags: ["Ethnic", "Graceful"], note: "Floor-length Anarkali in jewel tones — regal and graceful.", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80", similar: ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80"] },
  ],
  beach: [
    { name: "Floral Sundress", tags: ["Breezy", "Bright"], badge: "Perfect Match", note: "Light cotton sundress with bold tropical print — made for the beach.", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80", similar: ["https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80"] },
    { name: "Linen Shorts + Crop Top", tags: ["Casual", "Cool"], note: "Breathable linen duo — resort-ready and effortless.", img: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Maxi Kaftan", tags: ["Boho", "Flowy"], badge: "Trending", note: "Sheer or printed kaftan over swimwear — beach to brunch perfection.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=300&q=80"] },
  ],
  gym: [
    { name: "High-Waist Leggings + Sports Bra", tags: ["Sporty", "Fitted"], badge: "Perfect Match", note: "Compression fabric with mesh panels — performance meets style.", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&q=80","https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80"] },
    { name: "Athletic Co-ord Set", tags: ["Coordinated", "Functional"], badge: "Trending", note: "Matching jogger and bomber set — stylish warm-up and cooldown.", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80", similar: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80","https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80"] },
    { name: "Track Pants + Oversized Tee", tags: ["Relaxed", "Casual Sport"], note: "Loose track pants with graphic tee — post-gym cool style.", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80", similar: ["https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80","https://images.unsplash.com/photo-1518611012118-696072aa579a?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80"] },
  ],
  formal: [
    { name: "Floor-length Gown", tags: ["Opulent", "Dramatic"], badge: "Perfect Match", note: "Structured gown with a train — commands attention at any gala.", img: "https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80"] },
    { name: "Blazer Dress", tags: ["Power", "Modern"], badge: "Trending", note: "Structured blazer-style dress — modern femininity meets authority.", img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&q=80", similar: ["https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80"] },
    { name: "Embellished Saree Gown", tags: ["Fusion", "Regal"], note: "Pre-draped saree gown with stonework — best of both worlds.", img: "https://images.unsplash.com/photo-1614251056798-0a63eda2bb25?w=400&q=80", similar: ["https://images.unsplash.com/photo-1566479179817-c0b0ba429c4b?w=300&q=80","https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80"] },
  ],
  brunch: [
    { name: "Floral Midi Skirt + Blouse", tags: ["Pretty", "Fresh"], badge: "Perfect Match", note: "Knee-length floral midi skirt with tucked blouse — ideal for daytime.", img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80"] },
    { name: "Pastel Co-ord Set", tags: ["Soft", "Elegant"], badge: "Trending", note: "Pastel blazer-short set — polished and photogenic.", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80", similar: ["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80"] },
    { name: "Wrap Dress", tags: ["Effortless", "Classic"], note: "Wrap dress in a soft print — universally flattering for brunch.", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80", similar: ["https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80"] },
  ],
  college: [
    { name: "Oversized Hoodie + Jeans", tags: ["Casual", "Comfy"], badge: "Perfect Match", note: "Campus classic — relaxed hoodie with straight jeans and sneakers.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", similar: ["https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Crop Top + High-Waist Jeans", tags: ["Trendy", "Fun"], badge: "Trending", note: "Classic crop + high-waist combo — cool for lectures and hangouts.", img: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Printed Kurti + Leggings", tags: ["Indian", "Easy"], note: "Comfortable kurti with churidar — relaxed ethnic for campus.", img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4c5b?w=400&q=80", similar: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&q=80","https://images.unsplash.com/photo-1602573991155-21f0143bb61d?w=300&q=80","https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&q=80","https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&q=80"] },
  ],
  travel: [
    { name: "Utility Jumpsuit", tags: ["Practical", "Chic"], badge: "Perfect Match", note: "Belted utility jumpsuit — comfortable, stylish, and passport-ready.", img: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=400&q=80", similar: ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Knit Co-ord Set", tags: ["Cozy", "Smart"], badge: "Trending", note: "Soft knit set — loungewear chic for long-haul flights.", img: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
    { name: "Linen Trousers + Wrap Top", tags: ["Breezy", "Versatile"], note: "Breathable linen trousers with wrap top — airport to city seamlessly.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80", similar: ["https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=300&q=80","https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=300&q=80","https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=80","https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=80"] },
  ],
};

const HAIRSTYLES = {
  oval: [
    { icon: "💆", name: "Beach Waves", desc: "Effortless soft waves" },
    { icon: "🌀", name: "Sleek Low Bun", desc: "Sophisticated & neat" },
    { icon: "✨", name: "Half-up Half-down", desc: "Versatile & pretty" },
    { icon: "🌸", name: "Side-swept Curls", desc: "Romantic & elegant" },
  ],
  round: [
    { icon: "⬆️", name: "High Ponytail", desc: "Elongates face" },
    { icon: "💆", name: "Deep Side Part", desc: "Creates angles" },
    { icon: "🌊", name: "Layers + Volume on Top", desc: "Balances proportions" },
    { icon: "✨", name: "Updo with Height", desc: "Slimming effect" },
  ],
  square: [
    { icon: "🌀", name: "Soft Waves", desc: "Softens jawline" },
    { icon: "💆", name: "Side Part with Layers", desc: "Adds movement" },
    { icon: "🌸", name: "Loose Curls", desc: "Rounds the face" },
    { icon: "✨", name: "Textured Bob", desc: "Modern & flattering" },
  ],
  heart: [
    { icon: "💆", name: "Chin-length Bob", desc: "Adds width at jaw" },
    { icon: "🌊", name: "Side-swept Bangs", desc: "Narrows forehead" },
    { icon: "🌀", name: "Low Loose Bun", desc: "Elegant balance" },
    { icon: "✨", name: "Curtain Bangs + Layers", desc: "Trendy & flattering" },
  ],
};

const ACCESSORIES = [
  { id: "necklace", name: "Statement Necklace", desc: "Focal piece for neckline", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200&q=80" },
  { id: "earrings", name: "Gold Stud Earrings", desc: "Classic & refined", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&q=80" },
  { id: "watch", name: "Slim Gold Watch", desc: "Timeless elegance", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=200&q=80" },
  { id: "clutch", name: "Structured Clutch", desc: "Perfect for events", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&q=80" },
  { id: "bangles", name: "Bangle Stack", desc: "Layered boho-chic", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&q=80" },
  { id: "sunglasses", name: "Bold Sunglasses", desc: "Glamour & protection", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=200&q=80" },
  { id: "crossbody", name: "Crossbody Bag", desc: "Practical & stylish", img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=200&q=80" },
  { id: "ring", name: "Cocktail Ring", desc: "Bold statement piece", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=200&q=80" },
];

const STEPS = [
  { id: 1, label: "Occasion" },
  { id: 2, label: "Photos" },
  { id: 3, label: "Outfits" },
  { id: 4, label: "Hair & Style" },
  { id: 5, label: "Try On" },
];

export default function OutfitFlow({ user, updateUser, onBack }) {
  const [step, setStep] = useState(1);
  const [occasion, setOccasion] = useState(null);
  const [bodyPhotoFile, setBodyPhotoFile] = useState(null);
  const [facePhotoFile, setFacePhotoFile] = useState(null);
  const [bodyPhotoURL, setBodyPhotoURL] = useState(user.bodyPhoto || null);
  const [facePhotoURL, setFacePhotoURL] = useState(user.facePhoto || null);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedOutfit, setSelectedOutfit] = useState(null);
  const [similarPanel, setSimilarPanel] = useState(null);
  const [selectedHair, setSelectedHair] = useState(null);
  const [selectedAccessories, setSelectedAccessories] = useState([]);
  const [tryOnResult, setTryOnResult] = useState(null);
  const [tryOnLoading, setTryOnLoading] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const handleBodyPhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await fileToDataURL(file);
    setBodyPhotoFile(file);
    setBodyPhotoURL(url);
  };

  const handleFacePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await fileToDataURL(file);
    setFacePhotoFile(file);
    setFacePhotoURL(url);
  };

  const analyzeAndProceed = async () => {
    setLoading(true);
    try {
      let analysis = user.bodyShape && user.skinTone && !bodyPhotoFile && !facePhotoFile
        ? { bodyShape: user.bodyShape, skinTone: user.skinTone, faceShape: user.faceShape || "oval" }
        : null;

      if (!analysis) {
        const imgs = [];
        if (bodyPhotoFile) { const d = await fileToBase64(bodyPhotoFile); imgs.push({ data: d, type: bodyPhotoFile.type }); }
        if (facePhotoFile) { const d = await fileToBase64(facePhotoFile); imgs.push({ data: d, type: facePhotoFile.type }); }

        const prompt = `Analyze these photos and determine:\n1. Body shape (hourglass/pear/apple/rectangle/inverted triangle)\n2. Skin tone (fair/warm/medium/olive/deep/dark)\n3. Face shape (oval/round/square/heart/oblong)\n\nRespond ONLY in this exact JSON format, nothing else:\n{"bodyShape":"oval","skinTone":"medium","faceShape":"oval","skinUndertone":"warm"}`;

        let raw;
        if (imgs.length > 0) {
          raw = await callClaudeWithImages(prompt, imgs);
        } else {
          raw = await callClaude('Return this exact JSON: {"bodyShape":"rectangle","skinTone":"medium","faceShape":"oval","skinUndertone":"warm"}');
        }

        try {
          const clean = raw.replace(/```json|```/g, "").trim();
          analysis = JSON.parse(clean);
        } catch {
          analysis = { bodyShape: "rectangle", skinTone: "medium", faceShape: "oval", skinUndertone: "warm" };
        }

        updateUser({ bodyShape: analysis.bodyShape, skinTone: analysis.skinTone, faceShape: analysis.faceShape, bodyPhoto: bodyPhotoURL, facePhoto: facePhotoURL });
      }

      setAiAnalysis(analysis);
      setStep(3);
    } catch {
      setAiAnalysis({ bodyShape: "rectangle", skinTone: "medium", faceShape: "oval", skinUndertone: "warm" });
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  const toggleAccessory = (acc) => {
    setSelectedAccessories(prev =>
      prev.find(a => a.id === acc.id)
        ? prev.filter(a => a.id !== acc.id)
        : [...prev, acc]
    );
  };

  const handleTryOn = async () => {
    if (!selectedOutfit) return;
    setTryOnLoading(true);
    try {
      const accNames = selectedAccessories.map(a => a.name).join(", ") || "no accessories";
      const prompt = `The user selected the outfit "${selectedOutfit.name}" for a ${occasion} occasion.
Body shape: ${aiAnalysis?.bodyShape || "average"}, Skin tone: ${aiAnalysis?.skinTone || "medium"}, Face: ${aiAnalysis?.faceShape || "oval"}.
${selectedHair ? `Hairstyle: ${selectedHair.name}.` : ""}
Accessories selected: ${accNames}.

Give a warm, personal virtual try-on assessment:
1. How the outfit flatters their body type
2. Colour harmony with their skin tone
3. How the accessories complement the look
4. One styling tip to elevate the outfit
5. Overall rating out of 10
Use **bold** for key points. Keep it enthusiastic and personal.`;

      const result = await callClaude(prompt);
      setTryOnResult(result);
    } catch {
      setTryOnResult("**Great choice!** This outfit complements your body shape and skin tone beautifully. The accessories add the perfect finishing touch. **Rating: 8.5/10** ✨");
    } finally {
      setTryOnLoading(false);
    }
  };

  const saveOutfit = () => {
    const saved = {
      id: Date.now(),
      occasion,
      outfit: selectedOutfit?.name,
      hair: selectedHair?.name,
      accessories: selectedAccessories.map(a => a.name).join(", "),
      date: new Date().toLocaleDateString(),
    };
    updateUser({ savedOutfits: [...(user.savedOutfits || []), saved], outfitsGenerated: (user.outfitsGenerated || 0) + 1 });
    showToast("✨ Look saved to your profile!");
  };

  const outfits = OUTFIT_DATA[occasion] || OUTFIT_DATA.casual;
  const hairstyles = HAIRSTYLES[aiAnalysis?.faceShape] || HAIRSTYLES.oval;

  return (
    <div className="outfit-page">
      <div className="outfit-header">
        <button className="btn-back" onClick={onBack}>← Back</button>
        <div className="outfit-header-title serif">FashIntel Stylist</div>
      </div>

      <div className="step-indicator">
        {STEPS.map((s, i) => (
          <div className="step-item" key={s.id}>
            {i > 0 && <div className="step-line" />}
            <div className={`step-dot ${step === s.id ? "active" : step > s.id ? "done" : ""}`}>
              {step > s.id ? "✓" : s.id}
            </div>
            <span className="step-label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="step-content">

        {step === 1 && (
          <>
            <h2 className="step-title serif">Select an Occasion</h2>
            <p className="step-sub">What are you dressing for today?</p>
            <div className="occasion-grid">
              {OCCASIONS.map(occ => (
                <div key={occ.id} className={`occasion-card ${occasion === occ.id ? "selected" : ""}`} onClick={() => setOccasion(occ.id)}>
                  <span className="occasion-icon">{occ.icon}</span>
                  <div className="occasion-name">{occ.name}</div>
                  <div className="occasion-desc">{occ.desc}</div>
                </div>
              ))}
            </div>
            <div className="step-actions">
              <button className="btn-gold" onClick={() => setStep(2)} disabled={!occasion}>Continue →</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="step-title serif">Upload Your Photos</h2>
            <p className="step-sub">
              Upload photos so we can analyse your body shape, skin tone & face shape.
              {(user.bodyPhoto || user.bodyShape) && " Previous photos saved — skip if unchanged."}
            </p>
            {user.bodyShape && (
              <div className="profile-pill">
                <div className="profile-pill-dot" />
                Saved: {user.bodyShape} body · {user.skinTone} skin · {user.faceShape} face
              </div>
            )}
            <div className="photo-upload-grid">
              <div className={`photo-zone ${bodyPhotoURL ? "has-photo" : ""}`}>
                {bodyPhotoURL ? <img src={bodyPhotoURL} alt="Full body" /> : <>
                  <div className="photo-zone-icon">🧍</div>
                  <div className="photo-zone-title serif">Full Body Photo</div>
                  <p className="photo-zone-desc">Stand straight in good lighting for accurate body shape analysis.</p>
                </>}
                <input type="file" accept="image/*" onChange={handleBodyPhoto} />
              </div>
              <div className={`photo-zone ${facePhotoURL ? "has-photo" : ""}`}>
                {facePhotoURL ? <img src={facePhotoURL} alt="Face" /> : <>
                  <div className="photo-zone-icon">🤳</div>
                  <div className="photo-zone-title serif">Face Photo</div>
                  <p className="photo-zone-desc">Clear front-facing photo for face shape and skin tone matching.</p>
                </>}
                <input type="file" accept="image/*" onChange={handleFacePhoto} />
              </div>
            </div>
            {loading && (
              <div className="ai-loading">
                <div className="ai-spinner" />
                <div className="ai-loading-text">Analysing your photos…</div>
                <div className="ai-dots"><div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" /></div>
              </div>
            )}
            <div className="step-actions">
              <button className="btn-outline-gold" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-gold" onClick={analyzeAndProceed} disabled={loading || (!bodyPhotoURL && !user.bodyShape)}>
                {loading ? "Analysing…" : "Analyse & Continue →"}
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="step-title serif">Outfit Suggestions</h2>
            {aiAnalysis && (
              <p className="step-sub">
                Based on your <strong style={{ color: "var(--gold)" }}>{aiAnalysis.bodyShape}</strong> body,{" "}
                <strong style={{ color: "var(--gold)" }}>{aiAnalysis.skinTone}</strong> skin & {" "}
                <strong style={{ color: "var(--gold)" }}>{occasion}</strong> occasion — click any outfit to see similar styles.
              </p>
            )}

            <div className="outfit-results">
              {outfits.map((outfit, i) => (
                <div
                  key={i}
                  className={`outfit-card ${selectedOutfit?.name === outfit.name ? "selected" : ""}`}
                  onClick={() => {
                    setSelectedOutfit(outfit);
                    setSimilarPanel(similarPanel?.name === outfit.name ? null : outfit);
                  }}
                >
                  <div className="outfit-card-img" style={{ padding: 0, background: "#1A1714" }}>
                    <img
                      src={outfit.img}
                      alt={outfit.name}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    {outfit.badge && <div className="outfit-badge">{outfit.badge}</div>}
                    {selectedOutfit?.name === outfit.name && (
                      <div style={{ position: "absolute", bottom: 8, left: 8, background: "var(--gold)", color: "var(--dark)", fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "3px 8px", borderRadius: 20, zIndex: 2 }}>Selected ✓</div>
                    )}
                  </div>
                  <div className="outfit-card-body">
                    <div className="outfit-name">{outfit.name}</div>
                    <div className="outfit-tags">
                      {outfit.tags.map(t => <span className="outfit-tag" key={t}>{t}</span>)}
                    </div>
                    <div className="outfit-note">{outfit.note}</div>
                    <div style={{ marginTop: 10, fontSize: "0.7rem", color: "var(--gold)", letterSpacing: "0.04em" }}>
                      {similarPanel?.name === outfit.name ? "▲ Hide similar" : "▼ View similar styles"}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {similarPanel && (
              <div style={{ marginTop: 28, background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 16, padding: "24px 20px", animation: "fadeSlideIn 0.3s ease" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <div className="serif" style={{ fontSize: "1.3rem", color: "var(--cream)" }}>Similar to "{similarPanel.name}"</div>
                    <div style={{ fontSize: "0.73rem", color: "var(--muted)", marginTop: 4 }}>Tap any look to select it for your try-on</div>
                  </div>
                  <button onClick={() => setSimilarPanel(null)} style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 12px", color: "var(--muted)", cursor: "pointer", fontSize: "0.75rem" }}>✕ Close</button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                  {similarPanel.similar.map((imgUrl, idx) => {
                    const match = outfits.find(o => o.img === imgUrl);
                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          const chosen = match || { ...similarPanel, name: `${similarPanel.tags[0]} Style ${idx + 1}`, img: imgUrl };
                          setSelectedOutfit(chosen);
                          showToast(`✨ "${chosen.name}" selected!`);
                          setSimilarPanel(null);
                        }}
                        style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer", position: "relative", border: "1px solid rgba(201,169,110,0.2)", transition: "all 0.2s", aspectRatio: "3/4" }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(201,169,110,0.2)"; e.currentTarget.style.transform = "translateY(0)"; }}
                      >
                        <img src={imgUrl} alt={match ? match.name : `Similar look ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(14,12,10,0.9))", padding: "28px 10px 10px", fontSize: "0.65rem", color: "var(--cream)", textAlign: "center" }}>
                          {match ? match.name : `Similar look ${idx + 1}`}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: 14, fontSize: "0.7rem", color: "var(--muted)", textAlign: "center" }}>
                  Styles sharing similar silhouette, fabric or aesthetic with your selection
                </div>
              </div>
            )}

            <div className="step-actions" style={{ marginTop: 28 }}>
              <button className="btn-outline-gold" onClick={() => setStep(2)}>← Back</button>
              <button className="btn-gold" onClick={() => setStep(4)} disabled={!selectedOutfit}>
                Continue to Styling →
              </button>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h2 className="step-title serif">Hair & Accessories</h2>
            <p className="step-sub">
              Personalised for your {aiAnalysis?.faceShape || "oval"} face. Select <strong style={{ color: "var(--gold)" }}>multiple accessories</strong> — all will be included in your try-on assessment.
            </p>

            <div className="style-section">
              <div className="style-section-title serif">Hairstyles for You</div>
              <div className="style-grid">
                {hairstyles.map((h, i) => (
                  <div key={i} className={`style-card ${selectedHair?.name === h.name ? "selected" : ""}`} onClick={() => setSelectedHair(h)}>
                    <div className="style-card-icon">{h.icon}</div>
                    <div className="style-card-name">{h.name}</div>
                    <div className="style-card-desc">{h.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="style-section">
              <div className="style-section-title serif" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span>Accessories</span>
                {selectedAccessories.length > 0 && (
                  <span style={{ fontSize: "0.75rem", color: "var(--gold)", fontFamily: "DM Sans, sans-serif", fontWeight: 400 }}>
                    {selectedAccessories.length} selected
                  </span>
                )}
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: 18, marginTop: -10 }}>
                Tap to select multiple — build your complete look
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                {ACCESSORIES.map((a) => {
                  const isSelected = selectedAccessories.find(x => x.id === a.id);
                  return (
                    <div
                      key={a.id}
                      onClick={() => toggleAccessory(a)}
                      style={{
                        background: isSelected ? "rgba(201,169,110,0.12)" : "rgba(255,255,255,0.03)",
                        border: isSelected ? "1.5px solid var(--gold)" : "1px solid rgba(201,169,110,0.15)",
                        borderRadius: 12,
                        overflow: "hidden",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        position: "relative",
                      }}
                    >
                      <div style={{ height: 100, overflow: "hidden", position: "relative" }}>
                        <img src={a.img} alt={a.name} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        {isSelected && (
                          <div style={{ position: "absolute", top: 6, right: 6, width: 22, height: 22, background: "var(--gold)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", color: "var(--dark)", fontWeight: 700 }}>✓</div>
                        )}
                      </div>
                      <div style={{ padding: "10px 10px 12px" }}>
                        <div style={{ fontSize: "0.78rem", fontWeight: 500, color: isSelected ? "var(--gold)" : "var(--cream)", marginBottom: 3 }}>{a.name}</div>
                        <div style={{ fontSize: "0.65rem", color: "var(--muted)" }}>{a.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedAccessories.length > 0 && (
                <div style={{ marginTop: 18, padding: "12px 16px", background: "rgba(201,169,110,0.07)", borderRadius: 10, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: "0.7rem", color: "var(--muted)", marginRight: 4 }}>Your look includes:</span>
                  {selectedAccessories.map(a => (
                    <span key={a.id} onClick={() => toggleAccessory(a)} style={{ fontSize: "0.7rem", padding: "3px 10px", background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.3)", borderRadius: 20, color: "var(--gold)", cursor: "pointer" }}>
                      {a.name} ✕
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="step-actions">
              <button className="btn-outline-gold" onClick={() => setStep(3)}>← Back</button>
              <button className="btn-gold" onClick={() => setStep(5)}>Try This Look →</button>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <h2 className="step-title serif">Virtual Try-On</h2>
            <p className="step-sub">AI-personalised style assessment for your complete look.</p>

            <div className="tryon-container">
              <div className="tryon-preview">
                {facePhotoURL || bodyPhotoURL ? (
                  <>
                    <img src={bodyPhotoURL || facePhotoURL} alt="Your photo" />
                    {selectedOutfit && (
                      <div style={{ position: "absolute", top: 10, left: 10, right: 10, background: "rgba(14,12,10,0.78)", borderRadius: 10, padding: "10px 12px", backdropFilter: "blur(10px)" }}>
                        <div style={{ fontSize: "0.62rem", color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Styling with</div>
                        <div style={{ fontSize: "0.82rem", color: "var(--cream)", fontFamily: "Cormorant Garamond, serif" }}>{selectedOutfit.name}</div>
                        {selectedAccessories.length > 0 && (
                          <div style={{ fontSize: "0.62rem", color: "var(--muted)", marginTop: 4 }}>
                            + {selectedAccessories.map(a => a.name).join(", ")}
                          </div>
                        )}
                      </div>
                    )}
                    {tryOnResult && (
                      <div className="tryon-overlay">
                        <div className="tryon-suggestion" dangerouslySetInnerHTML={{
                          __html: tryOnResult.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>")
                        }} />
                      </div>
                    )}
                  </>
                ) : (
                  <div style={{ textAlign: "center", color: "var(--muted)" }}>
                    <div style={{ fontSize: "3rem", marginBottom: 12 }}>🪞</div>
                    <div className="serif" style={{ fontSize: "1.2rem" }}>No photo uploaded</div>
                    <div style={{ fontSize: "0.78rem", marginTop: 8 }}>Go back to step 2 to upload your photos</div>
                  </div>
                )}
                {tryOnLoading && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(14,12,10,0.82)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
                    <div className="ai-spinner" />
                    <div style={{ fontSize: "0.85rem", color: "var(--cream)" }}>Generating style assessment…</div>
                  </div>
                )}
              </div>

              <div className="tryon-options">
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 12 }}>Your Complete Look</div>

                  {selectedOutfit && (
                    <div className="tryon-option selected">
                      <div style={{ width: 44, height: 52, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                        <img src={selectedOutfit.img} alt={selectedOutfit.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div>
                        <div className="tryon-option-name">{selectedOutfit.name}</div>
                        <div className="tryon-option-desc">Selected outfit</div>
                      </div>
                    </div>
                  )}

                  {selectedHair && (
                    <div className="tryon-option selected" style={{ marginTop: 10 }}>
                      <div className="tryon-option-icon">{selectedHair.icon}</div>
                      <div>
                        <div className="tryon-option-name">{selectedHair.name}</div>
                        <div className="tryon-option-desc">Hairstyle</div>
                      </div>
                    </div>
                  )}

                  {selectedAccessories.length > 0 && (
                    <div style={{ marginTop: 10, padding: "10px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,169,110,0.2)", borderRadius: 10 }}>
                      <div style={{ fontSize: "0.62rem", color: "var(--muted)", marginBottom: 8, letterSpacing: "0.06em", textTransform: "uppercase" }}>Accessories ({selectedAccessories.length})</div>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {selectedAccessories.map(a => (
                          <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <img src={a.img} alt={a.name} style={{ width: 28, height: 28, borderRadius: 6, objectFit: "cover" }} />
                            <span style={{ fontSize: "0.65rem", color: "var(--cream)" }}>{a.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <button className="btn-gold" onClick={handleTryOn} disabled={tryOnLoading || !selectedOutfit}>
                  {tryOnLoading ? "Analysing…" : "✨ Get AI Style Assessment"}
                </button>
                <button className="btn-outline-gold" onClick={saveOutfit}>💾 Save This Look</button>
                <button className="btn-back" onClick={() => setStep(4)}>← Back to Styling</button>
              </div>
            </div>
          </>
        )}
      </div>

      {toast && <div className="toast">✨ {toast}</div>}

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
