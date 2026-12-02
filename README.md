# Snapaholic Shop 💄✨

A modern, high-performance, and fully responsive e-commerce web application built for **Snapaholic Shop**, specializing in authentic beauty, skincare, makeup, and hair care products across Lebanon and beyond.

---

## 🚀 Key Features

* **Modern Tech Stack:** Built with React, Vite, and Tailwind CSS for rapid styling and optimized performance.
* **Dynamic Shopping Experience:**
  * Category filtering across Makeup, Skincare, Hair Care, Perfume, and Body Care.
  * Interactive Cart Drawer with real-time subtotal calculation and quantity management.
  * Persistent Wishlist and Shopping Cart powered by browser `localStorage`.
* **Promotions & Live Countdown:** Dedicated Sale section featuring discount badges and a real-time countdown timer.
* **Smooth Animations & UI Polish:** Scroll-triggered animations (AOS), custom CSS keyframes, dual-direction infinite brand marquee, and responsive product carousels.
* **Localized Checkout Flow:** Interactive checkout modal supporting regional rules (such as Cash on Delivery and $5 flat-rate delivery across Lebanon) with instant order confirmation.

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Icons:** Lucide React
* **Animations:** AOS (Animate on Scroll) & Custom CSS Keyframes
* **Persistence:** Web Storage API (`localStorage`)

---

## 📁 Project Structure

```text
├── docs/                  # UX documentation & design justification
│   ├── UX_AUDIT.md        # Audit of legacy site friction points
│   └── UX_RATIONALE.md    # Scientific Laws of UX applied to the redesign
├── public/                # Static assets (logos, backgrounds, banner video)
├── src/
│   ├── components/        # Reusable UI (Navbar, CartDrawer, CheckoutModal, AuthModal, etc.)
│   ├── constants/         # Static & mock data (products, brands, reviews, sale items)
│   ├── section/           # Main page sections (Hero, Products, Sale, Brands, Reviews, FAQ, Footer)
│   ├── App.jsx            # Root component & global state management
│   ├── index.css          # Tailwind configuration & custom keyframe animations
│   └── main.jsx           # React DOM entry point
├── index.html             # Main HTML entry with Google Fonts & SEO meta tags
├── package.json           # Project dependencies and build scripts
└── README.md              # Project overview and setup instructions
```

---

## ⚙️ Getting Started

1. **Clone the repository:**
   `git clone https://github.com/your-username/snapaholic-shop.git && cd snapaholic-shop`
2. **Install dependencies:**
   `npm install`
3. **Start the development server:**
   `npm run dev`
4. **Build for production:**
   `npm run build`

---

## 📚 UX Documentation

Full documentation detailing the audit findings and the scientific **Laws of UX** implemented in this project can be found inside the `docs/` directory:
* [`docs/UX_AUDIT.md`](docs/UX_AUDIT.md) — Analysis of usability bottlenecks in the original store.
* [`docs/UX_RATIONALE.md`](docs/UX_RATIONALE.md) — Design decisions backed by core UX principles.

---
*Crafted for a seamless digital beauty retail experience.*
