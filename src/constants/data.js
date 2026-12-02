import { ShieldCheck, Truck, Banknote, Headphones } from "lucide-react";

// الترتيب مهم (Serial Position): Makeup أول شي وSALE آخر شي
export const navLinks = [
  { label: "Makeup", cat: "makeup" },
  { label: "Skincare", cat: "skincare" },
  { label: "Haircare", cat: "haircare" },
  { label: "Perfume", cat: "fragrance" },
  { label: "Brands", href: "#brands" },
  { label: "SALE", href: "#sale", highlight: true },
];

export const trustItems = [
  { title: "100% Authentic", sub: "Direct from distributors", icon: ShieldCheck },
  { title: "$5 Delivery", sub: "All across Lebanon", icon: Truck },
  { title: "Cash on Delivery", sub: "Pay when you receive", icon: Banknote },
  { title: "Beauty Support", sub: "Advice from our team", icon: Headphones },
];

export const contact = {
  whatsapp: "96170950686", 
  email: "hello@snapaholicshop.com",
  instagram: "https://www.instagram.com/snapaholicshop_official/",
  facebook: "https://www.facebook.com/snapaholicshop",
  tiktok: "https://www.tiktok.com/@snapaholicshop_official",
};