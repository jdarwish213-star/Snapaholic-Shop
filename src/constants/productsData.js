
export const productCategories = [
  { id: "all", label: "All" },
  { id: "makeup", label: "Makeup" },
  { id: "skincare", label: "Skincare" },
  { id: "haircare", label: "Hair Care" },
  { id: "fragrance", label: "Perfume" },
  { id: "body", label: "Body Care" },
];

const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const products = [
  // ===== Makeup =====
  { id: "m1", category: "makeup", brand: "Huda Beauty", name: "Easy Blur Foundation", desc: "Soft-focus natural airbrush finish", price: 42, oldPrice: 48, rating: 4.8, tag: "Best Seller", color: "#f3d4d4", image: img("photo-1631214540553-ff044a3ff1d4") },
  { id: "m2", category: "makeup", brand: "Huda Beauty", name: "Easy Bake Setting Powder", desc: "Long-lasting oil control matte", price: 38, rating: 4.9, tag: "New", color: "#f1e2d3", image: img("photo-1596462502278-27bfdc403348") },
  { id: "m3", category: "makeup", brand: "Huda Beauty", name: "Rose Quartz Palette", desc: "18 crystal-inspired shades", price: 68, rating: 4.7, color: "#ead8cc", image: img("photo-1512496015851-a90fb38ba796") },
  { id: "m4", category: "makeup", brand: "Tarte", name: "Shape Tape Concealer", desc: "Full coverage crease-proof", price: 32, rating: 4.8, tag: "Best Seller", color: "#e5e0dc", image: img("photo-1522335789203-aabd1fc54bc9") },
  { id: "m5", category: "makeup", brand: "Huda Beauty", name: "#FauxFilter Concealer", desc: "Luminous matte buildable coverage", price: 34, rating: 4.6, color: "#efe3d6", image: img("photo-1586495777744-4413f21062fa") },
  { id: "m7", category: "makeup", brand: "Huda Beauty", name: "Blush Filter Liquid", desc: "Soft natural flush", price: 28, rating: 4.5, color: "#f3d4d4", image: img("photo-1596704017254-9b121068fb31") },
  { id: "m8", category: "makeup", brand: "Lash Co.", name: "Volume Lash Mascara", desc: "Lifts, curls & lengthens", price: 16, rating: 4.6, color: "#e5e0dc", image: img("photo-1631214540553-ff044a3ff1d4") },
  { id: "m9", category: "makeup", brand: "Huda Beauty", name: "Empowered Eyeshadow", desc: "Buttery golds & neutrals", price: 65, rating: 4.8, color: "#ead8cc", image: img("photo-1512496015851-a90fb38ba796") },

  // ===== Skincare =====
  { id: "s1", category: "skincare", brand: "The Ordinary", name: "Hyaluronic Acid 2% + B5", desc: "Multi-depth hydration serum", price: 9, rating: 4.9, tag: "Best Seller", color: "#dfeef0", image: img("photo-1620916566398-39f1143ab7be") },
  { id: "s2", category: "skincare", brand: "The Ordinary", name: "Niacinamide 10% + Zinc", desc: "Controls oil & minimizes pores", price: 7, rating: 4.8, color: "#e8f1e4", image: img("photo-1611930022073-b7a4ba5fcccd") },
  { id: "s3", category: "skincare", brand: "The Ordinary", name: "AHA 30% + BHA 2% Peel", desc: "Weekly chemical exfoliant", price: 10, rating: 4.7, tag: "Popular", color: "#fbe7c6", image: img("photo-1556228578-8c89e6adf883") },
  { id: "s5", category: "skincare", brand: "The Ordinary", name: "Natural Moisturizing Factors", desc: "Surface hydration cream", price: 8, rating: 4.6, color: "#ece4f1", image: img("photo-1608979048467-6194dabc6a3d") },
  { id: "s6", category: "skincare", brand: "SunGuard", name: "SPF 50 Daily Sunscreen", desc: "No white cast light finish", price: 21, rating: 4.7, tag: "New", color: "#f6dfe2", image: img("photo-1556229010-6c3f2c9ca5f8") },
  { id: "s7", category: "skincare", brand: "Hydra", name: "Retinol Night Cream", desc: "Smooths fine lines overnight", price: 38, rating: 4.7, color: "#ece4f1", image: img("photo-1570172619644-dfd03ed5d881") },
  { id: "s8", category: "skincare", brand: "The Ordinary", name: "Squalane Cleanser", desc: "Gentle oil-based cleanser", price: 9, rating: 4.5, color: "#e8f1e4", image: img("photo-1556228578-8c89e6adf883") },
  { id: "s9", category: "skincare", brand: "Celimax", name: "Vita A Retinal Shot", desc: "Tightening booster", price: 23, rating: 4.6, color: "#fbe7c6", image: img("photo-1620916566398-39f1143ab7be") },
  { id: "s10", category: "skincare", brand: "Anua", name: "PDRN Glow Collagen Spray", desc: "Hydrating facial mist", price: 29, rating: 4.7, color: "#dfeef0", image: img("photo-1611930022073-b7a4ba5fcccd") },

  // ===== Hair Care =====
  { id: "h1", category: "haircare", brand: "Mielle", name: "Rosemary Mint Hair Oil", desc: "Strengthens & stimulates growth", price: 18, rating: 4.9, tag: "Best Seller", color: "#f4e3c3", image: img("photo-1608248543803-ba4f8c70ae0b") },
  { id: "h2", category: "haircare", brand: "Silky", name: "Argan Repair Hair Oil", desc: "Tames frizz, adds shine", price: 22, rating: 4.7, color: "#efe6dc", image: img("photo-1535585209827-a15fcdbc4c2d") },
  { id: "h3", category: "haircare", brand: "Silky", name: "Keratin Shampoo", desc: "Strengthens damaged hair", price: 19, rating: 4.5, color: "#ece3d8", image: img("photo-1625093742435-6fa192b6fb10") },
  { id: "h5", category: "haircare", brand: "Color Wow", name: "Dream Coat Spray", desc: "Anti-humidity glossy finish", price: 28, rating: 4.6, tag: "New", color: "#e3ecdf", image: img("photo-1598440947619-2c35fc9aa908") },
  { id: "h6", category: "haircare", brand: "Silky", name: "Heat Protect Spray", desc: "Shields up to 230°C", price: 17, rating: 4.4, color: "#e9e4dc", image: img("photo-1601049541289-9b1b7bbbfe19") },
  { id: "h7", category: "haircare", brand: "Mielle", name: "Rosemary Mint Scalp Scrub", desc: "Clarifies & removes buildup", price: 16, rating: 4.6, color: "#f4e3c3", image: img("photo-1608248543803-ba4f8c70ae0b") },
  { id: "h8", category: "haircare", brand: "Karsell", name: "Collagen Hair Mask", desc: "Argan oil deep repair", price: 22, rating: 4.5, color: "#efe6dc", image: img("photo-1535585209827-a15fcdbc4c2d") },
  { id: "h9", category: "haircare", brand: "Root Ritual", name: "Scalp Growth Serum", desc: "Rosemary & biotin blend", price: 31, rating: 4.6, color: "#e3ecdf", image: img("photo-1598440947619-2c35fc9aa908") },
  { id: "h10", category: "haircare", brand: "Silky", name: "Silk Conditioner", desc: "Soft tangle-free finish", price: 19, rating: 4.5, color: "#ece3d8", image: img("photo-1625093742435-6fa192b6fb10") },

  // ===== Fragrance =====
  { id: "f2", category: "fragrance", brand: "Aurum", name: "Golden Amber Parfum", desc: "Amber, saffron & woods", price: 72, rating: 4.8, tag: "New", color: "#f7e6c4", image: img("photo-1594035910387-fea47794261f") },
  { id: "f3", category: "fragrance", brand: "Maison Snap", name: "Vanilla Musk Mist", desc: "Soft everyday body mist", price: 28, rating: 4.6, color: "#f5ead9", image: img("photo-1592945403244-b3fbafd7f539") },
  { id: "f4", category: "fragrance", brand: "Aurum", name: "White Jasmine Eau", desc: "Fresh clean and airy", price: 54, rating: 4.7, color: "#eef0ea", image: img("photo-1588405748880-12d1d2a59f75") },
  { id: "f5", category: "fragrance", brand: "Maison Snap", name: "Citrus Bloom Cologne", desc: "Bergamot & neroli zest", price: 46, rating: 4.5, color: "#fbefd2", image: img("photo-1587017539504-67cfbddac569") },
  { id: "f6", category: "fragrance", brand: "Aurum", name: "Velvet Noir Parfum", desc: "Deep bold evening scent", price: 78, oldPrice: 95, rating: 4.9, tag: "Best Seller", color: "#e4dcdc", image: img("photo-1523293182086-7651a899d37f") },
  { id: "f7", category: "fragrance", brand: "Franck Olivier", name: "Perfumed Body Powder", desc: "Soft lasting fragrance", price: 32, rating: 4.4, color: "#f5ead9", image: img("photo-1592945403244-b3fbafd7f539") },
  { id: "f8", category: "fragrance", brand: "Maison Snap", name: "Musk Tahara", desc: "Clean intimate musk", price: 18, rating: 4.7, color: "#f0d9de", image: img("photo-1541643600914-78b084683601") },
  { id: "f9", category: "fragrance", brand: "Aurum", name: "Saffron Oud", desc: "Rich oriental woody", price: 82, rating: 4.8, color: "#f7e6c4", image: img("photo-1594035910387-fea47794261f") },
  { id: "f10", category: "fragrance", brand: "Maison Snap", name: "Rose Blush Mist", desc: "Light floral body mist", price: 24, rating: 4.5, color: "#f5ead9", image: img("photo-1588405748880-12d1d2a59f75") },

  // ===== Body Care =====
  { id: "b1", category: "body", brand: "Holistic", name: "Shea Body Butter", desc: "Rich 24h nourishment", price: 17, rating: 4.8, tag: "Best Seller", color: "#f3e9dd", image: img("photo-1612817288484-6f916006741a") },
  { id: "b2", category: "body", brand: "Holistic", name: "Coffee Body Scrub", desc: "Smooths and energises", price: 14, rating: 4.7, tag: "New", color: "#e9dccd", image: img("photo-1608571423902-eed4a5ad8108") },
  { id: "b3", category: "body", brand: "Holistic", name: "Lavender Body Wash", desc: "Calming gentle cleanse", price: 13, rating: 4.5, color: "#e9e3f0", image: img("photo-1556228720-195a672e8a03") },
  { id: "b5", category: "body", brand: "Bare Glow", name: "Hand Cream Trio", desc: "Shea, rose & almond", price: 19, rating: 4.6, color: "#f3e3e0", image: img("photo-1600857544200-b2f666a9a2ec") },
  { id: "b6", category: "body", brand: "Holistic", name: "Bath Salt Soak", desc: "Mineral detox ritual", price: 15, rating: 4.6, color: "#e2ece9", image: img("photo-1610461888750-10bfc601b874") },
  { id: "b7", category: "body", brand: "Dove", name: "Body Love Lotion", desc: "Restoring care formula", price: 12, rating: 4.4, color: "#f3e9dd", image: img("photo-1612817288484-6f916006741a") },
  { id: "b8", category: "body", brand: "Bare Glow", name: "Rose Quartz Roller Set", desc: "Facial roller + Gua Sha", price: 22, rating: 4.8, tag: "Popular", color: "#f6efe2", image: img("photo-1608571423902-eed4a5ad8108") },
  { id: "b9", category: "body", brand: "Holistic", name: "Argan Body Oil", desc: "Nourishing dry oil", price: 20, rating: 4.5, color: "#e9dccd", image: img("photo-1585232004423-244e0e6904e3") },
  { id: "b10", category: "body", brand: "Bare Glow", name: "Vanilla Body Cream", desc: "Soft scented moisture", price: 16, rating: 4.6, color: "#f3e3e0", image: img("photo-1556228720-195a672e8a03") },
];