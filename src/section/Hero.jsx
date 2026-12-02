import { ArrowRight } from "lucide-react";
import CategoryBar from "../components/CategoryBar";
import AnnouncementBar from "../components/AnnouncementBar";

export default function Hero({ ready }) {
  return (
    <section
      id="home"
      className="sticky top-[-15svh] z-0 min-h-svh w-full overflow-hidden"
    >
      {/* الخلفية */}
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat ${
          ready ? "animate-bg-zoom" : "scale-[1.12]"
        }`}
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />
      <AnnouncementBar/>
      <div className="absolute inset-0 bg-linear-to-r from-white/75 via-white/30 to-transparent" />

      <div className="relative z-10 flex min-h-svh flex-col justify-center px-5 pt-28 pb-36 sm:px-8 md:px-12 lg:px-16 xl:px-20">
        <div className="flex items-center gap-3 md:gap-4">
          <span className="text-[11px] tracking-[0.4em] text-neutral-700 sm:text-xs md:text-sm">
            BEAUTY REDEFINED
          </span>
          <span className="hidden h-px w-16 bg-amber-400 sm:block md:w-24 lg:w-28" />
        </div>

        <h1 className="mt-5 max-w-[18ch] font-['Playfair_Display'] text-[2.6rem] font-semibold leading-[1.08] text-neutral-950 sm:text-5xl md:mt-6 md:text-6xl lg:text-7xl xl:text-[5.2rem]">
          Your Beauty.
          <br />
          Our <span className="italic text-amber-300">Confidence.</span>
        </h1>

        <p className="mt-5 max-w-md text-base text-neutral-600 sm:text-lg md:mt-6 md:text-xl">
          Discover the best in skincare &amp; makeup.
        </p>

        <div className="mt-7 md:mt-8">
          <a
            href="#products"
            className="inline-flex items-center gap-3 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-md transition hover:bg-neutral-900 hover:text-amber-400 active:scale-95 md:px-8 md:py-4 md:text-base"
          >
            Shop Now <ArrowRight size={18} />
          </a>
        </div>
      </div>

      <CategoryBar />
    </section>
  );
}