// src/components/Navbar.jsx
import { useState } from "react";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";
import { navLinks } from "../constants/data";
import CartDrawer from "./CartDrawer";
import CheckoutModal from "./CheckoutModal";
import WishlistDrawer from "./WishlistDrawer";
import AuthModal from "./AuthModal";

export default function Navbar({
  cart,
  wishlist,
  query,
  onQuery,
  onSearch,
  onCategory,
  onRemoveCart,
  onQty,
  onToggleWish,
  onAddToCart,
  onSubmitOrder,
  deliveryOptions,
  paymentMethods,
  currency = "USD",
}) {
  const [panel, setPanel] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const toggle = (name) => setPanel((current) => (current === name ? null : name));
  const close = () => setPanel(null);
  const cartCount = cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

  const openCheckout = () => {
    setPanel(null);
    setCheckoutOpen(true);
  };

  const iconBtn =
    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-800 transition hover:bg-amber-100 hover:text-amber-700 active:scale-95 sm:h-11 sm:w-11";
  const badge =
    "absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold leading-none text-neutral-900 sm:h-5 sm:min-w-5 sm:text-[11px]";

  const handleLink = (event, link) => {
    close();
    if (link.cat) {
      event.preventDefault();
      onCategory(link.cat);
    }
  };

  const linkClass = (link) =>
    link.highlight
      ? "rounded-full bg-amber-400 px-4 py-1.5 font-bold text-neutral-950 transition hover:bg-neutral-950 hover:text-amber-300"
      : "relative pb-1 font-semibold after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-amber-400 after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <>
      <header className="fixed inset-x-0 top-9 z-30 px-3 sm:top-10 sm:px-4 md:px-5">
        <nav className="mx-auto flex max-w-7xl items-center gap-2 rounded-2xl border border-white/60 bg-white/80 px-3 py-2 shadow-sm backdrop-blur-md sm:gap-3 sm:rounded-3xl sm:px-4 sm:py-2.5 md:px-5">
          <a href="#home" className="flex shrink-0 items-center" onClick={close}>
            <img
              src="/logo.png"
              alt="Snapaholic"
              className="h-7 w-auto sm:h-8"
            />
          </a>

          <ul className="ml-2 hidden items-center gap-5 xl:flex xl:gap-7">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href ?? "#products"}
                  onClick={(event) => handleLink(event, link)}
                  className={linkClass(link)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              onSearch();
              close();
            }}
            role="search"
            className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-full border border-transparent bg-white/90 px-4 py-2 transition focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-400/30 md:flex lg:max-w-sm"
          >
            <input
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder="Search products or brands..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
            />
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 text-neutral-600 hover:text-amber-500"
            >
              <Search size={18} />
            </button>
          </form>

          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 md:ml-0">
            <button
              type="button"
              className={`${iconBtn} md:hidden`}
              onClick={() => toggle("search")}
              aria-label="Search"
              aria-expanded={panel === "search"}
            >
              <Search size={20} />
            </button>

            <button
              type="button"
              className={iconBtn}
              onClick={() => toggle("wish")}
              aria-label="Favorites"
            >
              <Heart size={20} className="sm:hidden" />
              <Heart size={22} className="hidden sm:block" />
              {wishlist.length > 0 && (
                <span className={badge}>{wishlist.length}</span>
              )}
            </button>

            <button
              type="button"
              className={`${iconBtn} hidden sm:flex`}
              onClick={() => toggle("user")}
              aria-label="Account"
            >
              <User size={22} />
            </button>

            <button
              type="button"
              className={iconBtn}
              onClick={() => toggle("cart")}
              aria-label="Cart"
              aria-expanded={panel === "cart"}
            >
              <ShoppingBag size={20} className="sm:hidden" />
              <ShoppingBag size={22} className="hidden sm:block" />
              {cartCount > 0 && <span className={badge}>{cartCount}</span>}
            </button>

            <button
              type="button"
              className={`${iconBtn} xl:hidden`}
              onClick={() => toggle("menu")}
              aria-label={panel === "menu" ? "Close menu" : "Open menu"}
              aria-expanded={panel === "menu"}
            >
              {panel === "menu" ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {panel === "search" && (
          <div className="mx-auto mt-2 max-w-7xl md:hidden">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                onSearch();
                close();
              }}
              role="search"
              className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md"
            >
              <Search size={18} className="shrink-0 text-neutral-500" />
              <input
                value={query}
                onChange={(event) => onQuery(event.target.value)}
                placeholder="Search products or brands..."
                aria-label="Search products"
                autoFocus
                className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-amber-300 px-4 py-1.5 text-xs font-semibold text-neutral-900"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {panel === "menu" && (
          <div className="mx-auto mt-2 max-w-7xl xl:hidden">
            <ul className="animate-pop overflow-hidden rounded-2xl border border-white/60 bg-white/95 py-2 shadow-xl backdrop-blur-md">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href ?? "#products"}
                    onClick={(event) => handleLink(event, link)}
                    className={`flex min-h-12 items-center px-5 text-[15px] font-semibold transition active:bg-amber-50 ${
                      link.highlight
                        ? "mx-3 my-1 rounded-xl bg-amber-300 text-neutral-950"
                        : "text-neutral-800 hover:bg-amber-50"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}

              <li className="border-t border-neutral-100 sm:hidden">
                <button
                  type="button"
                  onClick={() => toggle("user")}
                  className="flex min-h-12 w-full items-center gap-3 px-5 text-[15px] font-semibold text-neutral-800 hover:bg-amber-50"
                >
                  <User size={18} />
                  Account
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>

      {panel === "menu" && (
        <button
          type="button"
          className="fixed inset-0 z-20 cursor-default bg-black/20 backdrop-blur-[1px] xl:hidden"
          onClick={close}
          aria-label="Close menu"
        />
      )}

      <AuthModal open={panel === "user"} onClose={close} />

      <CartDrawer
        open={panel === "cart"}
        onClose={close}
        items={cart}
        onRemove={onRemoveCart}
        onQty={onQty}
        onCheckout={openCheckout}
        currency={currency}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        onSubmitOrder={onSubmitOrder}
        deliveryOptions={deliveryOptions}
        paymentMethods={paymentMethods}
        currency={currency}
      />

      <WishlistDrawer
        open={panel === "wish"}
        onClose={close}
        items={wishlist}
        onRemove={onToggleWish}
        onAddToCart={onAddToCart}
      />
    </>
  );
}