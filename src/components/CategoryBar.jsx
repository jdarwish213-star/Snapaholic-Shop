import { trustItems } from "../constants/data";

export default function CategoryBar() {
 
  const loop = [...trustItems, ...trustItems, ...trustItems];

  return (
    <div className="absolute inset-x-3 bottom-4 z-10 md:inset-x-6 md:bottom-6">
      <div className="marquee-wrap overflow-hidden rounded-2xl border border-white/50 bg-white/75 py-3.5 shadow-sm backdrop-blur-md md:rounded-3xl md:py-4">
        <ul className="animate-marquee flex w-max items-center">
          {loop.map(({ title, sub, icon: Icon }, i) => (
            <li key={`${title}-${i}`} className="flex items-center">
              <div className="flex items-center gap-3 px-7 md:gap-3.5 md:px-10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 md:h-11 md:w-11">
                  <Icon size={22} strokeWidth={1.7} />
                </span>
                <div className="leading-tight">
                  <p className="whitespace-nowrap text-sm font-semibold text-neutral-900 md:text-base">
                    {title}
                  </p>
                  <p className="mt-0.5 whitespace-nowrap text-xs text-neutral-500 md:text-sm">
                    {sub}
                  </p>
                </div>
              </div>
              <span className="h-9 w-px bg-neutral-300/80" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
     