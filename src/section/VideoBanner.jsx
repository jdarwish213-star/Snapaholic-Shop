import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function VideoBanner() {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <section
      aria-label="Snapaholic video banner"
      className="relative isolate z-10 w-full overflow-hidden bg-black"
      style={{ height: "clamp(260px, 43vw, 600px)" }}
    >
      <video
        ref={ref}
        className="block h-full w-full object-cover"
        src="/video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-10">
        <div className="text-white">
          <p className="font-['Playfair_Display'] text-2xl font-semibold md:text-4xl">New arrivals, just landed</p>
          <a
            href="#products"
            className="mt-4 inline-flex min-h-11 items-center rounded-full bg-amber-300 px-6 text-sm font-semibold text-neutral-950 transition hover:bg-white active:scale-95"
          >
            Shop now
          </a>
        </div>
        <button
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/85 text-neutral-900 backdrop-blur transition hover:bg-white"
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </section>
  );
}