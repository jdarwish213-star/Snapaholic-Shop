
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const saleInfo = {
  eyebrow: "Limited-time deals",
  title: "Hot deals,",
  titleAccent: "while they last",
  text: "Handpicked favourites at special prices. Grab them before the timer runs out.",
  panelTitle: "Sale",
  panelText: "Authentic beauty essentials, now for less.",
  buttonLabel: "Shop all sale",
  buttonLink: "#products",

  endsAt: "2026-12-31T23:59:59",
};

export const saleProducts = [
  { id: "sl1", brand: "Snapaholic", name: "Velvet Matte Lipstick", desc: "Long-wear creamy matte colour", price: 18, oldPrice: 24, rating: 4.7, color: "#f4d9d6", image: img("photo-1583241800698-e8ab01830a07") },
  { id: "sl2", brand: "Pure Skin", name: "Vitamin C Glow Serum", desc: "Brightens dull tired skin", price: 29, oldPrice: 35, rating: 4.8, color: "#fff1d6", image: img("photo-1570172619644-dfd03ed5d881") },
  { id: "sl3", brand: "Root Ritual", name: "Deep Repair Hair Mask", desc: "Weekly intense treatment", price: 26, oldPrice: 32, rating: 4.8, color: "#f2e5d0", image: img("photo-1617897903246-719242758050") },
  { id: "sl4", brand: "Maison Snap", name: "Rose Oud Eau de Parfum", desc: "Warm rich floral", price: 65, oldPrice: 80, rating: 4.9, color: "#f0d9de", image: img("photo-1541643600914-78b084683601") },
  { id: "sl5", brand: "Glow Lab", name: "Pro Brush Set", desc: "8 vegan ultra-soft brushes", price: 34, oldPrice: 42, rating: 4.7, color: "#efe3d6", image: img("photo-1522335789203-aabd1fc54bc9") },
  { id: "sl6", brand: "Bare Glow", name: "Coconut Body Oil", desc: "Silky dry-touch glow", price: 23, oldPrice: 28, rating: 4.7, color: "#f6efe2", image: img("photo-1585232004423-244e0e6904e3") },
];