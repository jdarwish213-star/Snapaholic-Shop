import { useState } from "react";
import { Sparkles, ChevronDown, Store, Truck, ShieldCheck, RefreshCw, Gem, Clock, BadgeCheck, MessageCircle } from "lucide-react";


const faqs = [
  {
    icon: Store,
    answerIcon: Gem,
    q: "What brands do you carry?",
    lead: "We carry 250+ global beauty brands.",
    a: "Including Huda Beauty, Charlotte Tilbury, Tarte, Mielle and The Ordinary. Use the Brands section to browse them all.",
  },
  {
    icon: Truck,
    answerIcon: Clock,
    q: "How long does delivery take?",
    lead: "Delivery takes 2–5 business days within Lebanon.",
    a: "We work with reliable shipping partners to get your order to you as quickly as possible.",
  },
  {
    icon: ShieldCheck,
    answerIcon: BadgeCheck,
    q: "Are your products authentic?",
    lead: "Yes, every product is 100% authentic.",
    a: "Everything comes directly from authorised distributors.",
  },
  {
    icon: RefreshCw,
    answerIcon: MessageCircle,
    q: "What is your return policy?",
    lead: "If something is wrong with your order, we will make it right.",
    a: "Message us on WhatsApp as soon as you receive it and our team will guide you through the next steps.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(-1); // كل الأسئلة مسكّرة بالبداية

  return (
    <section id="faq" className="relative z-10 overflow-hidden bg-[#fbf3e4]">
      {/* الخلفية: شريط علوي على الجوال، وكامل القسم على الشاشات الكبيرة */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-72 bg-cover bg-position:[15%_30%] sm:h-96 bg-no-repeat lg:inset-0 lg:h-auto lg:bg-size:[100%_auto] lg:bg-top-left"
        style={{ backgroundImage: "url('/faq-bg.png')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-48 h-24 bg-linear-to-b from-transparent to-[#fbf3e4] sm:top-72 lg:hidden"
      />
      <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-transparent via-white/10 to-white/40 lg:block" />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-64 sm:pt-80 md:px-8 lg:pb-20 lg:pt-20">
        <div className="lg:ml-auto lg:w-[56%]">
          {/* الشارة */}
          <div data-aos="fade-up" className="flex items-center justify-center gap-4">
            <span className="hidden h-px flex-1 bg-amber-400/60 sm:block" />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-5 py-2 text-sm font-semibold text-amber-700 shadow-sm backdrop-blur">
              <Sparkles size={16} /> FAQ
            </span>
            <span className="hidden h-px flex-1 bg-amber-400/60 sm:block" />
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-6 text-center font-['Playfair_Display'] text-4xl font-semibold leading-[1.1] text-neutral-950 md:text-5xl lg:text-6xl"
          >
            A little help,
            <br />
            <span className="italic text-amber-600">whenever you need it</span>
          </h2>

          <p data-aos="fade-up" data-aos-delay="200" className="mt-4 text-center text-sm text-neutral-800 md:text-base">
            Find quick answers to your most common questions.
          </p>
          <div className="mx-auto mt-4 h-px w-28 bg-amber-500/70" />

          {/* الأسئلة */}
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              const Icon = f.icon;
              const AnswerIcon = f.answerIcon;
              return (
                <div key={f.q}>
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className={`flex min-h-16 w-full items-center gap-4 rounded-full border bg-white/70 px-3 py-2.5 pr-5 text-left shadow-sm backdrop-blur-md transition duration-300 hover:bg-white/90 ${
                        isOpen
                          ? "border-amber-300 shadow-[0_10px_30px_-12px_rgba(245,170,30,0.55)]"
                          : "border-white/70"
                      }`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 md:h-12 md:w-12">
                        <Icon size={22} strokeWidth={1.7} />
                      </span>
                      <span className="flex-1 font-['Playfair_Display'] text-base font-semibold text-neutral-950 md:text-lg">
                        {f.q}
                      </span>
                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-neutral-800 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </h3>

                  {/* الجواب داخل غيمة */}
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows] duration-500 ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden pt-2">
                      <div className="relative mt-2 rounded-4xl border border-[#e6b84d] bg-linear-to-br from-white to-[#fff0d2] shadow-[0_12px_24px_-8px_rgba(230,160,30,0.28)] sm:rounded-[2.5rem]">
                        {/* فقاعات صغيرة فوق لتعطي شكل الغيمة */}
                        <span aria-hidden="true" className="absolute -top-2 left-8 h-5 w-5 rounded-full border border-[#e6b84d] bg-white sm:left-12" />
                        <span aria-hidden="true" className="absolute -top-3.5 left-14 h-7 w-7 rounded-full border border-[#e6b84d] bg-white sm:left-20" />

                        <div className="relative flex items-center gap-3 px-5 py-5 sm:gap-4 sm:px-8 sm:py-6 md:px-10">
                          <Sparkles size={22} className="hidden shrink-0 text-amber-500 sm:block" />
                          <p className="min-w-0 flex-1 wrap-break-word  text-sm leading-6 text-neutral-800 md:text-base">
                            <span className="font-semibold text-neutral-950">{f.lead}</span> {f.a}
                          </p>
                          <span
                            aria-hidden="true"
                            className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full border border-amber-300/80 bg-white/60 text-amber-600 shadow-md md:flex lg:h-20 lg:w-20"
                          >
                            <AnswerIcon size={30} strokeWidth={1.4} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}