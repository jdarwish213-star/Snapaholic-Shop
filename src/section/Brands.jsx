import { useEffect, useRef, useState } from "react";
import { brands } from "../constants/brandsData";

const logoCache = new Map();
const logoRequests = new Map();

const normalizeName = (value) =>
  value.toLocaleLowerCase().replace(/[^a-z0-9]/g, "");

function findBrandLogo(name) {
  const key = normalizeName(name);

  if (logoCache.has(key)) {
    return Promise.resolve(logoCache.get(key));
  }

  if (logoRequests.has(key)) {
    return logoRequests.get(key);
  }

  const request = fetch(
    `https://logoapi.sh/search?q=${encodeURIComponent(name)}`
  )
    .then((response) => {
      if (!response.ok) throw new Error("Logo lookup failed");
      return response.json();
    })
    .then((data) => {
      const exactMatch = data.results?.find(
        (result) =>
          !result.fuzzy && normalizeName(result.name) === key
      );

      const logoUrl = exactMatch?.logo ?? null;
      logoCache.set(key, logoUrl);
      return logoUrl;
    })
    .catch(() => {
      logoCache.set(key, null);
      return null;
    })
    .finally(() => {
      logoRequests.delete(key);
    });

  logoRequests.set(key, request);
  return request;
}

function BrandTile({ brand, duplicate = false }) {
  const tileRef = useRef(null);
  const [logoUrl, setLogoUrl] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const element = tileRef.current;
    if (!element) return;

    let mounted = true;

    const loadLogo = () => {
      findBrandLogo(brand.name).then((url) => {
        if (mounted) setLogoUrl(url);
      });
    };

    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window)
    ) {
      loadLogo();

      return () => {
        mounted = false;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        loadLogo();
      },
      { rootMargin: "120px" }
    );

    observer.observe(element);

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, [brand.name]);

  const initials = brand.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <a
      ref={tileRef}
      href={brand.href}
      tabIndex={duplicate ? -1 : 0}
      aria-label={`Shop ${brand.name}`}
      className={`flex h-15.5 w-43.5 shrink-0 items-center gap-2.5 rounded-2xl border border-neutral-200/80 bg-white px-3 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md sm:h-16.5 sm:w-47.5 sm:gap-3 sm:px-3.5 ${
        duplicate ? "pointer-events-none" : ""
      }`}
    >
      <span className="grid h-9.5 w-9.5 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#fbf8f4] p-1.5">
        {logoUrl && !imageFailed ? (
          <img
            src={logoUrl}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="font-['Playfair_Display'] text-[13px] font-bold text-amber-700">
            {initials}
          </span>
        )}
      </span>

      <span className="truncate text-left text-[11px] font-semibold tracking-wide text-neutral-800 sm:text-xs">
        {brand.name}
      </span>
    </a>
  );
}

export default function Brands() {
  const [paused, setPaused] = useState(false);

  const rows = [0, 1, 2].map((rowIndex) => ({
    id: rowIndex,
    direction: rowIndex === 1 ? "right" : "left",
    duration: [165, 180, 172][rowIndex],
    brands: brands.filter((_, index) => index % 3 === rowIndex),
  }));

  const pauseMarquee = () => setPaused(true);
  const resumeMarquee = () => setPaused(false);

  return (
    <section
  id="brands"
  className="relative isolate z-20 overflow-hidden bg-white py-8 sm:py-9"
  style={{
    backgroundColor: "#ffffff",
    backgroundImage: "none",
    opacity: 1,
  }}
>
      <style>{`
        @keyframes brands-move-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes brands-move-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .brands-marquee-track {
            animation: none !important;
          }
        }
      `}</style>

      <header className="mx-auto mb-6 max-w-7xl px-4 text-center sm:mb-7 md:px-8">
        <p
          data-aos="fade-up"
          className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-amber-300 sm:text-xs"
        >
          Our world of beauty
        </p>

        <h2
          data-aos="fade-up"
          data-aos-delay="80"
          className="font-['Playfair_Display'] text-3xl font-semibold leading-tight text-neutral-950 sm:text-4xl"
        >
          Brands
        </h2>

        <p className="mt-2 text-xs text-neutral-500 sm:text-sm">
          Explore {brands.length} brands available at Snapaholic
        </p>
      </header>

      <div className="space-y-3 sm:space-y-4">
        {rows.map((row) => (
          <div
            key={row.id}
            className="overflow-hidden"
            onMouseEnter={pauseMarquee}
            onMouseLeave={resumeMarquee}
            onFocusCapture={pauseMarquee}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                resumeMarquee();
              }
            }}
          >
            <div
              className="brands-marquee-track flex w-max will-change-transform"
              style={{
                animation: `brands-move-${row.direction} ${row.duration}s linear infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="flex w-max shrink-0 gap-3 pr-3"
                >
                  {row.brands.map((brand) => (
                    <BrandTile
                      key={`${copy}-${brand.id}`}
                      brand={brand}
                      duplicate={copy === 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}