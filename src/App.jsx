// src/App.jsx
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Hero from "./section/Hero";
import Intro from "./components/Intro";
import ShopByCategory from "./section/ShopByCategory";
import Products from "./section/Products";
import Sale from "./section/Sale";
import Brands from "./section/Brands";
import VideoBanner from "./section/VideoBanner";
import Reviews from "./section/Reviews";
import FAQ from "./section/FAQ";
import Footer from "./section/Footer";
import { productCategories } from "./constants/productsData";

const readSavedList = (key) => {
  if (typeof window === "undefined") return [];

  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const DELIVERY_OPTIONS = [
  {
    id: "standard",
    label: "Standard delivery · 2–5 business days",
    fee: 5,
  },
  {
    id: "express",
    label: "Express delivery",
    fee: null,
  },
];

const PAYMENT_METHODS = [
  { id: "cash_on_delivery", label: "Cash on delivery" },
  { id: "card", label: "Credit or debit card (Visa / Mastercard)" },
  { id: "paypal", label: "PayPal" },
  { id: "apple_pay", label: "Apple Pay" },
  { id: "google_pay", label: "Google Pay" },
];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [cart, setCart] = useState(() => readSavedList("snapaholic-cart"));
  const [wishlist, setWishlist] = useState(() =>
    readSavedList("snapaholic-wishlist")
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 700,
      offset: 40,
      easing: "ease-out-cubic",
    });
  }, []);

  useEffect(() => {
    window.localStorage.setItem("snapaholic-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem(
      "snapaholic-wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, qty: (Number(item.qty) || 1) + 1 }
            : item
        );
      }

      return [...current, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const changeCartQuantity = (id, quantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(1, quantity) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (product) => {
    setWishlist((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product]
    );
  };

  const scrollToProducts = (categoryId) => {
    const section = document.getElementById("products");
    if (!section) return;

    section.scrollIntoView({ behavior: "smooth", block: "start" });

    const category = productCategories.find(
      (item) => item.id === categoryId
    );
    if (!category) return;

    const categoryButton = [...section.querySelectorAll("button")].find(
      (button) =>
        button.textContent.trim().toLowerCase() ===
        category.label.trim().toLowerCase()
    );

    categoryButton?.click();
  };

  const handleSearch = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // استبدل submitOrder داخل App.jsx بهذا الوضع التجريبي
const submitOrder = async (order) => {
  const orderId = `SN-DEMO-${Date.now().toString().slice(-6)}`;

  setCart([]);

  return {
    orderId,
    paymentStatus:
      order.paymentMethod === "cash_on_delivery"
        ? "due_on_delivery"
        : "demo",
  };
};

  return (
    <>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      <Navbar
        cart={cart}
        wishlist={wishlist}
        query={query}
        onQuery={setQuery}
        onSearch={handleSearch}
        onCategory={scrollToProducts}
        onRemoveCart={removeFromCart}
        onQty={changeCartQuantity}
        onToggleWish={toggleWishlist}
        onAddToCart={addToCart}
        onSubmitOrder={submitOrder}
        deliveryOptions={DELIVERY_OPTIONS}
        paymentMethods={PAYMENT_METHODS}
        currency="USD"
      />

      <main>
        <Hero ready={introDone} />

        <ShopByCategory onSelect={scrollToProducts} />



           <Sale
          wishlist={wishlist}
          onToggleWish={toggleWishlist}
          onAddToCart={addToCart}
        />


        
        <Products
          wishlist={wishlist}
          onToggleWish={toggleWishlist}
          onAddToCart={addToCart}
        />

       

        <Brands />
        <VideoBanner />
        <Reviews />
        <FAQ />
      </main>

      <Footer onCategory={scrollToProducts} />
    </>
  );
}