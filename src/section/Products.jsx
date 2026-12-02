
import { useEffect, useRef, useState } from "react";
import {
  Heart,
  ShoppingCart,
  Package,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { products, productCategories } from "../constants/productsData";

const trackPad = "max(1rem, calc((100vw - 80rem) / 2 + 2rem))";

export default function Products({ wishlist, onToggleWish, onAddToCart }) {
  const [cat, setCat] = useState("all");
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const list =
    cat === "all"
      ? products
      : products.filter((product) => product.category === cat);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const changeCategory = (id) => {
    setCat(id);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const arrowClass =
    "rounded-full border border-neutral-300 bg-white p-3 text-neutral-900 transition hover:border-amber-400 hover:bg-amber-400 active:scale-90";

  return (
    <section
      ref={sectionRef}
      id="products"
      className="relative z-10 overflow-x-clip bg-[#fbf8f4] pt-16 pb-8 md:pt-24 md:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              data-aos="fade-up"
              className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-400"
            >
              Shop the glow
            </p>

            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="font-['Playfair_Display'] text-4xl font-semibold leading-[1.1] text-neutral-950 md:text-6xl"
            >
              Beauty picks,{" "}
              <span className="italic text-amber-300">made for you</span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-4 max-w-md text-sm text-neutral-500 md:text-base"
            >
              Clean, holistic essentials for your skin, hair and soul — loved by
              thousands.
            </p>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="300"
            className="hidden gap-2 md:flex"
          >
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous products"
              className={arrowClass}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next products"
              className={arrowClass}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0"
        >
          {productCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => changeCategory(category.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                cat === category.id
                  ? "bg-amber-400 text-neutral-900 shadow-md"
                  : "bg-white text-neutral-700 hover:bg-amber-50 hover:text-amber-800"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div
        key={cat}
        ref={trackRef}
        style={{
          paddingInline: trackPad,
          scrollPaddingInline: trackPad,
        }}
        className="no-scrollbar flex w-full items-stretch snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-8 pt-3 md:gap-5"
      >
        {list.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            inView={inView}
            liked={wishlist.some((item) => item.id === product.id)}
            onToggleWish={onToggleWish}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <div className="mt-2 flex justify-center gap-3 md:hidden">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Previous products"
          className={arrowClass}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Next products"
          className={arrowClass}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
  inView,
  liked,
  onToggleWish,
  onAddToCart,
}) {
  const [adding, setAdding] = useState(false);

  const addToCart = () => {
    if (adding) return;

    onAddToCart(product);
    setAdding(true);
    setTimeout(() => setAdding(false), 1300);
  };

  return (
    <article
      className={`${
        inView ? "card-in" : "opacity-0"
      } group flex h-full min-h-110 w-[44vw] min-w-40 max-w-[320px] shrink-0 snap-start flex-col self-stretch overflow-hidden rounded-[1.75rem] border border-neutral-100 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(251,191,36,0.45)] sm:min-h-120 sm:w-[30vw] md:w-[24vw] lg:min-h-127.5 lg:w-[20vw] xl:w-[17vw] 2xl:min-h-147.5 2xl:w-75`}
      style={{ animationDelay: `${Math.min(index, 8) * 90}ms` }}
    >
      <div
        className="relative aspect-4/5 overflow-hidden rounded-[1.4rem]"
        style={{ background: product.color }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {product.tag && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-neutral-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur md:text-[11px]">
            {product.tag}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWish(product)}
          aria-label={`Add ${product.name} to favorites`}
          className={`absolute right-2.5 top-2.5 rounded-full p-2 shadow-md backdrop-blur transition active:scale-90 ${
            liked
              ? "bg-amber-400 text-white"
              : "bg-white/90 text-neutral-800 hover:text-amber-500"
          }`}
        >
          <Heart
            size={16}
            fill={liked ? "currentColor" : "none"}
            className={liked ? "animate-heart" : ""}
          />
        </button>
      </div>

      <div className="flex min-h-55 flex-1 flex-col px-2 pb-2 pt-3 sm:min-h-50 lg:min-h-47.5 2xl:min-h-51.25">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-600 md:text-[11px]">
            {product.brand}
          </p>

          <span className="flex shrink-0 items-center gap-1 text-[11px] font-medium text-neutral-500">
            <Star size={12} className="fill-amber-300 text-amber-950" />
            {product.rating}
          </span>
        </div>

        <h3 className="mt-1 wrap-break-word font-['Playfair_Display'] text-[13px] font-semibold leading-snug text-neutral-950 sm:text-base md:text-lg">
          {product.name}
        </h3>

        <p className="mt-1 wrap-break-word text-[10px] leading-4 text-neutral-500 sm:text-xs sm:leading-[1.15rem]">
          {product.desc}
        </p>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-['Playfair_Display'] text-xl font-bold leading-none text-neutral-950 md:text-2xl">
            <span className="align-top text-sm text-black">$</span>
            {product.price}
          </span>

          {product.oldPrice && (
            <span className="text-xs text-neutral-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={addToCart}
            aria-label={`Add ${product.name} to cart`}
            className="relative flex h-10 w-full items-center justify-center overflow-hidden rounded-full bg-amber-300 text-xs font-semibold text-neutral-900 transition-all duration-300 hover:bg-neutral-900 hover:text-amber-300 hover:shadow-md active:scale-95 md:h-11 md:text-sm"
          >
            <span
              className={`flex items-center gap-2 transition-all duration-300 ${
                adding ? "translate-y-8 opacity-0" : ""
              }`}
            >
              <ShoppingCart size={16} />
              Add to cart
            </span>

            {adding && (
              <span className="cart-run absolute left-1/2 top-1/2">
                <Package
                  size={12}
                  strokeWidth={2.5}
                  className="box-drop absolute left-1.75 top-0.5"
                />
                <ShoppingCart size={24} strokeWidth={2.2} />
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
