import { X, Heart, ShoppingCart } from "lucide-react";

export default function WishlistDrawer({ open, onClose, items, onRemove, onAddToCart }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <aside className="animate-slide-in absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <Heart size={20} className="fill-amber-400 text-amber-400" />
            <h2 className="font-['Playfair_Display'] text-xl font-semibold text-neutral-900">
              Favorites <span className="text-amber-500">({items.length})</span>
            </h2>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 transition hover:bg-neutral-100">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="mt-16 flex flex-col items-center text-center">
              <Heart size={48} className="mb-4 text-neutral-300" />
              <p className="text-neutral-500">No favorites yet</p>
              <button onClick={onClose} className="mt-4 text-sm font-medium text-amber-600 underline">
                Discover products
              </button>
            </div>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-4 rounded-2xl border border-neutral-100 bg-[#fbf8f4]/60 p-3">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl" style={{ background: i.color }}>
                  {i.image && <img src={i.image} alt={i.name} className="h-full w-full object-cover" />}
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">{i.brand}</p>
                  <p className="font-medium text-neutral-900 line-clamp-1">{i.name}</p>
                  <p className="mt-0.5 font-semibold text-neutral-800">${i.price}</p>
                  <button
                    onClick={() => onAddToCart(i)}
                    className="mt-2 flex w-fit items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-900 hover:text-amber-400"
                  >
                    <ShoppingCart size={13} /> Add to cart
                  </button>
                </div>
                <button onClick={() => onRemove(i)} className="self-start text-amber-500 transition hover:text-red-500">
                  <Heart size={20} fill="currentColor" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}