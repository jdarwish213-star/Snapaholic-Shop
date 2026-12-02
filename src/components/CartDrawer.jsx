
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";

const money = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(Number(value) || 0);

export default function CartDrawer({
  open,
  onClose,
  items = [],
  onRemove,
  onQty,
  onCheckout,
  currency = "USD",
}) {
  const subtotal = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1),
    0
  );

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-neutral-950">
              Your bag
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              {items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0)}{" "}
              items
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-full p-2 text-neutral-600 transition hover:bg-amber-50 hover:text-neutral-950"
          >
            <X size={21} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag size={38} className="text-amber-400" />
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">
              Your bag is empty
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              Add a product and it will appear here.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-amber-400"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {items.map((item) => {
                const quantity = Number(item.qty) || 1;

                return (
                  <article
                    key={item.id}
                    className="flex gap-4 border-b border-neutral-100 pb-4"
                  >
                    <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-neutral-900">
                            {item.name}
                          </p>
                          {item.brand && (
                            <p className="mt-1 text-xs text-neutral-500">
                              {item.brand}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="shrink-0 rounded-full p-1.5 text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center gap-2 rounded-full border border-neutral-200 px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onQty(item.id, Math.max(1, quantity - 1))}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="rounded-full p-1 text-neutral-600 hover:bg-amber-50"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-5 text-center text-sm font-medium">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onQty(item.id, quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="rounded-full p-1 text-neutral-600 hover:bg-amber-50"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <span className="font-semibold text-neutral-950">
                          {money((Number(item.price) || 0) * quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="border-t border-neutral-200 bg-white px-5 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Items subtotal</span>
                <span className="font-semibold text-neutral-950">
                  {money(subtotal, currency)}
                </span>
              </div>
              <p className="mt-2 text-xs text-neutral-500">
                Delivery and any applicable taxes are confirmed at checkout.
              </p>

              <button
                type="button"
                onClick={onCheckout}
                disabled={items.length === 0}
                className="mt-5 flex min-h-12 w-full items-center justify-center rounded-full bg-amber-300 px-5 text-sm font-bold text-neutral-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Checkout
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}