import { useEffect, useState } from "react";

export default function Intro({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
  
    const t1 = setTimeout(() => setLeaving(true), 1600);
    const t2 = setTimeout(onDone, 2200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-100 transition-opacity duration-500 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* خلفية بيضاء صلبة من البداية عشان ما يبين الموقع ورا */}
      <div className="absolute inset-0 bg-white" />

      {/* الدائرة الصفراء */}
      <div className="animate-circle-open absolute inset-0 bg-amber-400" />

      {/* الدائرة البيضاء فوقها */}
      <div
        className="animate-circle-open absolute inset-0 bg-white"
        style={{ animationDelay: "0.18s" }}
      />

      {/* النصوص والشعار */}
      <div className="relative flex h-full flex-col items-center justify-center gap-3 md:gap-4">
        <p
          className="animate-fade-up text-xs tracking-[0.45em] text-neutral-600 md:text-sm"
          style={{ animationDelay: "0.25s" }}
        >
          WELCOME TO
        </p>

        <img
          src="/logo.png"
          alt="Snapaholic"
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="animate-fade-up h-16 md:h-20"
          style={{ animationDelay: "0.35s" }}
        />

        <h1
          className="animate-fade-up font-['Anton'] text-3xl tracking-wide text-neutral-900 md:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.45s" }}
        >
          SNAPAHOLICSHOP
        </h1>
      </div>
    </div>
  );
}