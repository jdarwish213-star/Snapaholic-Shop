import { useEffect, useRef, useState } from "react";
import { Star, BadgeCheck, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "../constants/reviewsData";

const AUTOPLAY_MS = 5000;

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

const average = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

function Avatar({ name, src, size = 44 }) {
  const [failed, setFailed] = useState(false);
  const dim = `${size}px`;

  if (!src || failed) {
    return (
      <span
        className="grid shrink-0 place-items-center rounded-full bg-amber-100 font-['Playfair_Display'] font-bold text-amber-800"
        style={{ width: dim, height: dim, fontSize: size * 0.36 }}
        aria-hidden="true"
      >
        {initials(name)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="shrink-0 rounded-full object-cover ring-2 ring-amber-200/80"
      style={{ width: dim, height: dim }}
    />
  );
}

export default function Reviews() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const slides = Array.from(track.querySelectorAll("[data-slide]"));
      const left = track.getBoundingClientRect().left;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.getBoundingClientRect().left - left);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
      setCanPrev(track.scrollLeft > 2);
      setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
    };

    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir) => {
    const track = trackRef.current;
    const first = track?.querySelector("[data-slide]");
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
    track.scrollBy({
      left: dir * (first.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  const goTo = (i) => {
    const track = trackRef.current;
    const slide = track?.querySelector(`[data-slide-index="${i}"]`);
    if (!track || !slide) return;
    track.scrollTo({
      left:
        slide.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      if (atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
      else move(1);
    }, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [paused, visible]);

  const arrow =
    "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition hover:border-amber-400 hover:bg-amber-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative z-10 overflow-hidden bg-[#fbf8f4] py-10 sm:py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              data-aos="fade-up"
              className="font-['Playfair_Display'] text-2xl font-semibold leading-tight text-neutral-950 sm:text-3xl md:text-4xl lg:text-5xl"
            >
              Loved by our clients
            </h2>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3"
            >
              <div className="flex gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < Math.round(average)
                        ? "fill-amber-400 text-amber-500"
                        : "text-neutral-300"
                    }
                  />
                ))}
              </div>
              <p className="text-xs text-neutral-700 sm:text-sm">
                <span className="font-semibold text-neutral-950">
                  {average.toFixed(1)}
                </span>{" "}
                from {reviews.length} verified buyers
              </p>
            </div>
          </div>

          <div data-aos="fade-left" className="hidden gap-2 md:flex">
            <button
              onClick={() => move(-1)}
              disabled={!canPrev}
              aria-label="Previous reviews"
              className={arrow}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => move(1)}
              disabled={!canNext}
              aria-label="Next reviews"
              className={arrow}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          dir="ltr"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto scroll-smooth px-4 pb-6 pt-2 sm:gap-4 md:mx-0 md:scroll-px-1 md:px-1"
        >
          {reviews.map((r, index) => (
            <article
              key={r.id}
              data-slide
              data-slide-index={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${reviews.length}`}
              data-aos="fade-up"
              data-aos-delay={Math.min(index, 3) * 100}
              className="group relative flex w-[78%] max-w-85 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white p-4 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(251,191,36,0.5)] sm:w-[calc((100%-1rem)/2)] sm:max-w-none sm:rounded-3xl sm:p-6 lg:w-[calc((100%-2rem)/3)] md:p-7"
            >
              <Quote
                size={64}
                strokeWidth={1.2}
                className="pointer-events-none absolute h-12 w-12 sm:h-16 sm:w-16 -right-2 -top-2 rotate-180 text-amber-100 transition duration-500 group-hover:text-amber-200"
                aria-hidden="true"
              />

              <div
                className="relative flex gap-0.5"
                aria-label={`${r.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    style={
                      visible
                        ? { animationDelay: `${index * 120 + i * 90}ms` }
                        : undefined
                    }
                    className={`h-4 w-4 sm:h-4.5 sm:w-4.5 ${visible ? "star-pop" : "opacity-0"} ${
                      i < r.rating
                        ? "fill-amber-400 text-amber-500"
                        : "text-neutral-300"
                    }`}
                  />
                ))}
              </div>

              <p className="relative mt-3 flex-1 text-sm leading-6 text-neutral-800 sm:mt-4 sm:text-base sm:leading-7">
                {r.text}
              </p>

              {/* ↓↓↓ هون الصورة (الأفاتار) جنب الاسم */}
              <div className="relative mt-4 flex items-center gap-3 border-t border-neutral-100 pt-3 sm:mt-6 sm:pt-4">
                <Avatar name={r.name} src={r.avatar} size={40} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-neutral-950 sm:text-base">
                    {r.name}{" "}
                    <span className="font-normal text-neutral-600">
                      · {r.city}
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-neutral-600">
                    <BadgeCheck size={14} className="shrink-0 text-amber-700" />
                    Verified buyer · {r.product}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          {reviews.map((r, i) => (
            <button
              key={r.id}
              onClick={() => goTo(i)}
              aria-label={`Go to review ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i
                  ? "w-8 bg-amber-400"
                  : "w-2 bg-neutral-300 hover:bg-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}