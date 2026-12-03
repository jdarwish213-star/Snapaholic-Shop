import { useState } from "react";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { contact } from "../constants/data";


function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.5l.5-3H14V9z" />
    </svg>
  );
}

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.8a6.34 6.34 0 0010.86 4.48V13.4a8.27 8.27 0 004.78 1.5V11.4a4.85 4.85 0 01-1.2-.16z" />
    </svg>
  );
}

const socials = [
  { name: "Instagram", href: contact.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: contact.facebook, Icon: FacebookIcon },
  { name: "TikTok", href: contact.tiktok, Icon: TikTokIcon },
];

export default function Footer({ onCategory }) {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState({ type: "", text: "" });

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMsg({ type: "error", text: "Enter a valid email, like name@example.com" });
      return;
    }
    // TODO: اربطها بخدمة النشرة البريدية
    setMsg({ type: "ok", text: "You're in. Watch your inbox for new arrivals and offers." });
    setEmail("");
  };

  const shop = [
    { label: "Makeup", cat: "makeup" },
    { label: "Skincare", cat: "skincare" },
    { label: "Hair Care", cat: "haircare" },
    { label: "Perfume", cat: "fragrance" },
    { label: "Body Care", cat: "body" },
  ];

  const explore = [
    { label: "Brands", href: "#brands" },
    { label: "Sale", href: "#sale" },
    { label: "Reviews", href: "#reviews" },
    
  ];

  const company = [
    { label: "Shipping Info", href: "#faq" },
   
    { label: "Contact Us", href: `https://wa.me/${contact.whatsapp}` },
  ];

  const legal = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ];

  const linkCls =
    "group inline-flex min-h-9 items-center gap-1 text-sm text-white/75 transition duration-300 hover:text-amber-300";

  return (
    <footer
      className="relative z-10 overflow-hidden text-white"
      style={{ background: "linear-gradient(to bottom, #656565 0%, #3d3d3d 30%, #1f1f1f 100%)" }}
    >
      {/* لمعة خفيفة في الخلفية */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-amber-300/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        {/* ——— Newsletter ——— */}
        <div className="flex flex-col gap-6 rounded-[2rem] border border-white/25 bg-white/10 p-6 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.4)] backdrop-blur-md md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-md">
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold md:text-3xl text-white">
              Get new arrivals <span className="italic text-amber-300">first</span>
            </h2>
            <p className="mt-2 text-sm text-white/80">
              New products and exclusive offers. No spam, ever.
            </p>
          </div>

          <form onSubmit={subscribe} noValidate className="w-full md:max-w-md">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address"
                className="min-h-12 w-full rounded-full border border-white/25 bg-black/20 px-5 text-sm outline-none placeholder:text-white/40 focus:border-amber-300/50 focus:ring-2 focus:ring-amber-300/30"
              />
              <button
                type="submit"
                className="min-h-12 shrink-0 rounded-full bg-amber-300 px-6 text-sm font-semibold text-neutral-950 transition hover:bg-white active:scale-95"
              >
                Subscribe
              </button>
            </div>
            {msg.text && (
              <p
                role="status"
                className={`mt-2 text-sm ${msg.type === "ok" ? "text-green-400" : "text-red-400"}`}
              >
                {msg.text}
              </p>
            )}
          </form>
        </div>

        {/* ——— Main grid ——— */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-5">
          {/* Brand blurb */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="#home" className="inline-block">
              <img
                src="/logo.png"
                alt="Snapaholic"
                className="h-10 w-auto "
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              Authentic beauty from the brands you love — delivered across Lebanon.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-white/65">
              <MapPin size={15} className="shrink-0 text-amber-400" />
              <span>Lebanon · 2–5 days · $5 COD</span>
            </div>
            <a
              href={`mailto:${contact.email}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-amber-300"
            >
              <Mail size={15} className="shrink-0 text-amber-400" />
              {contact.email}
            </a>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Shop
            </h3>
            <ul className="space-y-1">
              {shop.map((s) => (
                <li key={s.cat}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      onCategory(s.cat);
                    }}
                    className={linkCls}
                  >
                    {s.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>
            <ul className="space-y-1">
              {explore.map((h) => (
                <li key={h.label}>
                  <a href={h.href} className={linkCls}>
                    {h.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company / policies */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Company
            </h3>
            <ul className="space-y-1">
              {company.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={linkCls}
                  >
                    {c.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-white/65">
              Cash on delivery
              <br />
              Prices in USD ($)
              <br />
              Lebanon only
            </p>
          </div>

          {/* Social */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white">
              Follow us
            </h3>
            <p className="mb-4 text-sm text-white/65">
              New drops, tips &amp; behind the scenes.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="footer-social group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-amber-300 backdrop-blur transition duration-300 hover:border-amber-300 hover:bg-amber-300 hover:text-neutral-950 hover:scale-110 active:scale-95"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ——— Bottom bar ——— */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row">
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <p className="text-xs text-white/55">
              © {new Date().getFullYear()} Snapaholicshop. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex items-center gap-4 text-xs">
              {legal.map((l, i) => (
                <span key={l.label} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden="true" className="h-3 w-px bg-white/25" />}
                  <a href={l.href} className="text-white/70 transition hover:text-amber-300">
                    {l.label}
                  </a>
                </span>
              ))}
            </nav>
          </div>

          {/* شعار على اليمين */}
          <a href="#home" className="order-first sm:order-0" aria-label="Back to top">
            <img
              src="/logo.png"
              alt="Snapaholic"
              className="h-9 w-auto sm:h-11"
              onError={(e) => {
                e.currentTarget.outerHTML =
                  '<span class="font-[\'Playfair_Display\'] text-lg font-semibold tracking-wide text-amber-300">Snapaholic</span>';
              }}
            />
          </a>
        </div>
      </div>

      {/* أنيميشن الأيقونات الاجتماعية */}
      <style>{`
        @keyframes socialPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.35); }
          50%      { box-shadow: 0 0 0 8px rgba(251, 191, 36, 0); }
        }
        .footer-social {
          animation: socialPulse 2.4s ease-in-out infinite;
        }
        .footer-social:nth-child(2) { animation-delay: 0.4s; }
        .footer-social:nth-child(3) { animation-delay: 0.8s; }

        @media (prefers-reduced-motion: reduce) {
          .footer-social { animation: none; }
        }
      `}</style>
    </footer>
  );
}
