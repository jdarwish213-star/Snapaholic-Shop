// src/section/Sale.jsx
import { useEffect, useRef, useState } from "react";
import {
  Heart,
  ShoppingCart,
  Package,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { saleProducts, saleInfo } from "../constants/saleData";

const percentOff = (product) =>
  Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

const maxOff = Math.max(...saleProducts.map(percentOff));

const remaining = (endsAt) =>
  Math.max(0, new Date(endsAt).getTime() - Date.now());

function useCountdown(endsAt) {
  const [ms, setMs] = useState(() => (endsAt ? remaining(endsAt) : 0));

  useEffect(() => {
    if (!endsAt) return;

    const timer = setInterval(() => {
      setMs(remaining(endsAt));
    }, 1000);

    return () => clearInterval(timer);
  }, [endsAt]);

  const seconds = Math.floor(ms / 1000);

  return {
    active: Boolean(endsAt) && ms > 0,
    parts: [
      { label: "Days", value: Math.floor(seconds / 86400) },
      { label: "Hrs", value: Math.floor((seconds % 86400) / 3600) },
      { label: "Min", value: Math.floor((seconds % 3600) / 60) },
      { label: "Sec", value: seconds % 60 },
    ],
  };
}

export default function Sale({ wishlist, onToggleWish, onAddToCart }) {
  const carouselRef = useRef(null);
  const { active, parts } = useCountdown(saleInfo.endsAt);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateCarouselState = () => {
      const slides = Array.from(
        carousel.querySelectorAll("[data-sale-slide]")
      );

      if (slides.length === 0) return;

      const carouselLeft = carousel.getBoundingClientRect().left;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      slides.forEach((slide, index) => {
        const distance = Math.abs(
          slide.getBoundingClientRect().left - carouselLeft
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
      setCanScrollPrev(carousel.scrollLeft > 2);
      setCanScrollNext(
        carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 2
      );
    };

    carousel.addEventListener("scroll", updateCarouselState, {
      passive: true,
    });
    window.addEventListener("resize", updateCarouselState);
    updateCarouselState();

    return () => {
      carousel.removeEventListener("scroll", updateCarouselState);
      window.removeEventListener("resize", updateCarouselState);
    };
  }, []);

  const moveCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstSlide = carousel.querySelector("[data-sale-slide]");
    if (!firstSlide) return;

    const gap =
      Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 16;
    const distance = firstSlide.getBoundingClientRect().width + gap;

    carousel.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const goToSlide = (index) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const slide = carousel.querySelector(
      `[data-sale-slide-index="${index}"]`
    );
    if (!slide) return;

    const targetLeft =
      slide.getBoundingClientRect().left -
      carousel.getBoundingClientRect().left +
      carousel.scrollLeft;

    carousel.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  const arrowClass =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-sm transition hover:border-amber-300 hover:bg-amber-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <section
      id="sale"
      className="relative isolate overflow-x-clip bg-white py-14 md:py-20"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p
              data-aos="fade-up"
              className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-500"
            >
              {saleInfo.eyebrow}
            </p>

            <h2
              data-aos="fade-up"
              data-aos-delay="100"
              className="font-['Playfair_Display'] text-4xl font-semibold leading-[1.1] text-neutral-950 sm:text-5xl md:text-6xl"
            >
              {saleInfo.title}{" "}
              <span className="italic text-amber-400">
                {saleInfo.titleAccent}
              </span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-4 max-w-xl text-sm leading-6 text-neutral-500 md:text-base"
            >
              {saleInfo.text}
            </p>
          </div>

          <div
            data-aos="fade-left"
            className="flex items-center gap-2 self-end md:self-auto"
          >
            <button
              type="button"
              onClick={() => moveCarousel(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous sale products"
              className={arrowClass}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => moveCarousel(1)}
              disabled={!canScrollNext}
              aria-label="Next sale products"
              className={arrowClass}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="mb-8 rounded-3xl border border-amber-100 bg-linear-to-r from-[#fffaf0] via-white to-[#fff8e8] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-19 w-19 shrink-0 flex-col items-center justify-center rounded-2xl bg-neutral-950 text-amber-300">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
                  Up to
                </span>
                <span className="font-['Playfair_Display'] text-3xl font-bold leading-none">
                  {maxOff}%
                </span>
              </div>

              <div>
                <p className="font-['Playfair_Display'] text-xl font-semibold text-neutral-950 sm:text-2xl">
                  {saleInfo.panelTitle}
                </p>
                <p className="mt-1 max-w-md text-sm leading-5 text-neutral-500">
                  {saleInfo.panelText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {active && (
                <div className="grid min-w-55 flex-1 grid-cols-4 gap-2 sm:flex-none">
                  {parts.map((part) => (
                    <div
                      key={part.label}
                      className="min-w-0 rounded-xl border border-amber-100 bg-white px-2 py-2 text-center"
                    >
                      <p className="font-['Playfair_Display'] text-lg font-semibold tabular-nums text-neutral-900 sm:text-xl">
                        {String(part.value).padStart(2, "0")}
                      </p>
                      <p className="text-[9px] uppercase tracking-wider text-neutral-400">
                        {part.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <a
                href={saleInfo.buttonLink}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-950 hover:text-amber-300 active:scale-95 sm:w-auto"
              >
                {saleInfo.buttonLabel}
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-neutral-900">
              Sale favorites
            </p>
            <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
              Swipe to explore all {saleProducts.length} offers
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-600">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(saleProducts.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={carouselRef}
          dir="ltr"
          role="region"
          aria-label="Sale products"
          aria-roledescription="carousel"
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-5 pt-2"
        >
          {saleProducts.map((product, index) => (
            <div
              key={product.id}
              data-sale-slide
              data-sale-slide-index={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${saleProducts.length}`}
              data-aos="fade-up"
              data-aos-delay={Math.min(index, 4) * 70}
              className="w-[82%] min-w-57.5 shrink-0 snap-start sm:w-[48%] sm:min-w-0 md:w-[40%] lg:w-[31%] xl:w-[24%]"
            >
              <SaleCard
                product={product}
                liked={wishlist.some((item) => item.id === product.id)}
                onToggleWish={onToggleWish}
                onAddToCart={onAddToCart}
              />
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          {saleProducts.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to sale product ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-amber-400"
                  : "w-2 bg-neutral-200 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SaleCard({ product, liked, onToggleWish, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    if (added) return;

    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1300);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-100 bg-white p-2 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(251,191,36,0.55)]">
      <div
        className="relative aspect-square overflow-hidden rounded-[1.35rem]"
        style={{ backgroundColor: product.color || "#f8f5f0" }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-amber-300 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-neutral-950 shadow-sm">
          -{percentOff(product)}%
        </span>

        <button
          type="button"
          onClick={() => onToggleWish(product)}
          aria-label={
            liked
              ? `Remove ${product.name} from favorites`
              : `Add ${product.name} to favorites`
          }
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur transition active:scale-90 ${
            liked
              ? "bg-amber-400 text-white"
              : "bg-white/90 text-neutral-800 hover:bg-white hover:text-amber-600"
          }`}
        >
          <Heart
            size={17}
            fill={liked ? "currentColor" : "none"}
            className={liked ? "animate-heart" : ""}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-600">
            {product.brand}
          </p>

          <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-neutral-500">
            <Star size={13} className="fill-amber-300 text-amber-500" />
            {product.rating}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-1 font-['Playfair_Display'] text-base font-semibold text-neutral-950">
          {product.name}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-neutral-500">
          {product.desc}
        </p>

        <div className="mt-4 flex items-end gap-2">
          <span className="font-['Playfair_Display'] text-xl font-bold leading-none text-neutral-950">
            <span className="align-top text-sm">$</span>
            {product.price}
          </span>

          <span className="text-xs text-neutral-400 line-through">
            ${product.oldPrice}
          </span>
        </div>

        <button
          type="button"
          onClick={addToCart}
          aria-label={`Add ${product.name} to cart`}
          className="relative mt-4 flex h-11 w-full items-center justify-center overflow-hidden rounded-full bg-amber-300 text-xs font-semibold text-neutral-900 transition-all duration-300 hover:bg-black text-[14px] hover:text-amber-300 hover:shadow-md active:scale-95"
        >
          <span
            className={`flex items-center gap-2 transition-all duration-300 ${
              added ? "translate-y-8 opacity-0" : ""
            }`}
          >
            <ShoppingCart size={16} />
            Add to cart
          </span>

          {added && (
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
    </article>
  );
}