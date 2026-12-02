const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

const cards = [
  { id: "makeup", label: "Makeup", image: img("photo-1596462502278-27bfdc403348") },
  { id: "skincare", label: "Skincare", image: img("photo-1620916566398-39f1143ab7be") },
  { id: "haircare", label: "Hair Care", image: img("photo-1608248543803-ba4f8c70ae0b") },
  { id: "fragrance", label: "Perfume", image: img("photo-1541643600914-78b084683601") },
  { id: "body", label: "Body Care", image: img("photo-1612817288484-6f916006741a") },
];

export default function ShopByCategory({ onSelect }) {
  return (
    <section className="relative z-10 bg-[#fbf8f4] py-12 sm:py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <h2
          data-aos="fade-up"
          className="mb-6 font-['Playfair_Display'] text-2xl font-semibold text-neutral-950 sm:mb-8 sm:text-3xl md:mb-10 md:text-5xl"
        >
          Shop by category
        </h2>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:gap-4 lg:grid-cols-5">
          {cards.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c.id)}
              className="group relative aspect-3/4 overflow-hidden rounded-2xl text-left sm:rounded-3xl last:col-span-2 lg:last:col-span-1"
            >
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

              {/* النص + زر Shop */}
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-2.5 sm:inset-x-3 sm:bottom-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:p-0 sm:px-1 sm:pb-1 md:inset-x-4 md:bottom-4">
                <span className="font-['Playfair_Display'] text-[15px] font-semibold leading-tight text-white sm:text-lg md:text-xl">
                  {c.label}
                </span>
                <span className="w-fit rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-semibold text-neutral-950 transition group-hover:bg-white sm:px-3 sm:py-1 sm:text-xs">
                  Shop
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}