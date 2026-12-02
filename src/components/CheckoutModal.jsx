// src/components/CheckoutModal.jsx
import { useEffect, useMemo, useState } from "react";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Package,
  Smartphone,
  Truck,
  Wallet,
  X,
} from "lucide-react";

const COUNTRY_SUGGESTIONS = [
  "Lebanon",
  "Syria",
  "Jordan",
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Egypt",
  "United States",
  "United Kingdom",
  "Canada",
];

const DELIVERY_OPTIONS = [
  {
    id: "delivery",
    label: "Delivery",
    detail: "Within Lebanon",
    Icon: Truck,
  },
  {
    id: "shipping",
    label: "Shipping",
    detail: "International carrier",
    Icon: Package,
  },
];

const PAYMENT_OPTIONS = [
  { id: "cash_on_delivery", label: "Cash on delivery", Icon: Banknote },
  { id: "card", label: "Credit or debit card", Icon: CreditCard },
  { id: "paypal", label: "PayPal", Icon: Wallet },
  { id: "wallet", label: "Apple Pay / Google Pay", Icon: Smartphone },
];

const DELIVERY_FEE = 5;

const money = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(Number(value) || 0);

const isLebanon = (country = "") => {
  const value = country.trim().toLowerCase();
  return value === "lebanon" || value === "لبنان";
};

export default function CheckoutModal({
  open,
  onClose,
  items = [],
  onSubmitOrder,
  currency = "USD",
}) {
  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    country: "",
    area: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("shipping");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + (Number(item.price) || 0) * (Number(item.qty) || 1),
        0
      ),
    [items]
  );

  const lebanonOrder = isLebanon(customer.country);
  const availableDeliveryOptions = lebanonOrder
    ? DELIVERY_OPTIONS.filter((option) => option.id === "delivery")
    : DELIVERY_OPTIONS;
  const availablePaymentOptions = lebanonOrder
    ? PAYMENT_OPTIONS.filter((option) => option.id === "cash_on_delivery")
    : PAYMENT_OPTIONS;

  const deliveryFee = lebanonOrder && deliveryMethod === "delivery"
    ? DELIVERY_FEE
    : null;

  const total =
    deliveryFee === null ? null : subtotal + deliveryFee;

  useEffect(() => {
    if (!open) return;

    setCustomer({
      fullName: "",
      email: "",
      country: "",
      area: "",
    });
    setDeliveryMethod("shipping");
    setPaymentMethod("card");
    setSubmitting(false);
    setError("");
    setConfirmation(null);
  }, [open]);

  if (!open) return null;

  const updateCustomer = (event) => {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));

    if (name === "country" && isLebanon(value)) {
      setDeliveryMethod("delivery");
      setPaymentMethod("cash_on_delivery");
    } else if (name === "country" && isLebanon(customer.country)) {
      setDeliveryMethod("shipping");
      setPaymentMethod("card");
    }
  };

  const submitOrder = async (event) => {
    event.preventDefault();
    setError("");

    if (!items.length) {
      setError("Your bag is empty.");
      return;
    }

    if (
      lebanonOrder &&
      (deliveryMethod !== "delivery" ||
        paymentMethod !== "cash_on_delivery")
    ) {
      setError("Orders within Lebanon use Delivery and Cash on delivery.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: Number(item.price) || 0,
          quantity: Number(item.qty) || 1,
        })),
        customer,
        subtotal,
        deliveryFee,
        total,
        deliveryMethod,
        paymentMethod,
        currency,
      };

      const result =
        typeof onSubmitOrder === "function"
          ? await onSubmitOrder(payload)
          : {
              orderId: `SN-DEMO-${Date.now().toString().slice(-6)}`,
            };

      setConfirmation({
        orderId:
          result?.orderId || `SN-DEMO-${Date.now().toString().slice(-6)}`,
        customer,
        deliveryMethod,
        paymentMethod,
      });
    } catch (submitError) {
      setError(submitError?.message || "Could not reserve this order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="max-h-[90dvh] w-full max-w-120 overflow-y-auto rounded-3xl bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-neutral-100 px-5 py-3.5 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-700">
              Snapaholic
            </p>
            <h2
              id="checkout-title"
              className="mt-0.5 font-['Playfair_Display'] text-xl font-semibold text-neutral-950 sm:text-2xl"
            >
              {confirmation ? "Thank you for your order!" : "Checkout"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="rounded-full p-2 text-neutral-600 transition hover:bg-amber-50"
          >
            <X size={19} />
          </button>
        </header>

        {confirmation ? (
          <div className="px-5 py-8 text-center sm:px-7">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 size={38} className="text-green-600" />
            </div>

            <h3 className="mt-4 font-['Playfair_Display'] text-xl font-semibold text-neutral-950">
              Your order is reserved, {confirmation.customer.fullName}.
            </h3>

            <p className="mt-2 text-sm text-neutral-600">
              Reference:{" "}
              <strong className="text-neutral-900">
                {confirmation.orderId}
              </strong>
            </p>

            <p className="mt-2 text-sm text-neutral-600">
              {confirmation.deliveryMethod === "delivery"
                ? `Delivery to ${confirmation.customer.area}, Lebanon`
                : `${confirmation.deliveryMethod} to ${confirmation.customer.area}, ${confirmation.customer.country}`}
            </p>

            <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
              Thank you for shopping with us. This is a demo reservation; no
              payment was processed or order sent to the store.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-10 rounded-full bg-amber-300 px-7 text-sm font-semibold text-neutral-950 transition hover:bg-amber-400"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <form onSubmit={submitOrder} className="space-y-3.5 px-5 py-4 sm:px-6">
            <div className="rounded-2xl border border-amber-100 bg-amber-50/60 px-4 py-3">
              <div className="flex items-center justify-between text-sm text-neutral-600">
                <span>
                  Items (
                  {items.reduce(
                    (sum, item) => sum + (Number(item.qty) || 1),
                    0
                  )}
                  )
                </span>
                <span>{money(subtotal, currency)}</span>
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-amber-200 pt-2 text-sm font-semibold text-neutral-950">
                <span>{total === null ? "Items total" : "Total"}</span>
                <span>
                  {total === null
                    ? `${money(subtotal, currency)} + shipping`
                    : money(total, currency)}
                </span>
              </div>

              {lebanonOrder && (
                <p className="mt-1 text-right text-[10px] text-neutral-500">
                  Includes {money(DELIVERY_FEE, currency)} delivery
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-xs font-medium text-neutral-700">
                Full name
                <input
                  required
                  name="fullName"
                  autoComplete="name"
                  value={customer.fullName}
                  onChange={updateCustomer}
                  placeholder="Your full name"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-neutral-300 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
              </label>

              <label className="text-xs font-medium text-neutral-700">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={customer.email}
                  onChange={updateCustomer}
                  placeholder="you@example.com"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-neutral-300 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
              </label>

              <label className="text-xs font-medium text-neutral-700">
                Country
                <input
                  required
                  type="text"
                  name="country"
                  list="checkout-country-options"
                  autoComplete="country-name"
                  value={customer.country}
                  onChange={updateCustomer}
                  placeholder="Type any country"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-neutral-300 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
                <datalist id="checkout-country-options">
                  {COUNTRY_SUGGESTIONS.map((country) => (
                    <option key={country} value={country} />
                  ))}
                </datalist>
              </label>

              <label className="text-xs font-medium text-neutral-700">
                Area / village
                <input
                  required
                  name="area"
                  value={customer.area}
                  onChange={updateCustomer}
                  placeholder="Beirut, village, or neighborhood"
                  className="mt-1 block min-h-10 w-full rounded-xl border border-neutral-300 px-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                />
              </label>
            </div>

            <fieldset>
              <legend className="mb-2 text-xs font-semibold text-neutral-800">
                Delivery method
              </legend>

              <div className="grid grid-cols-2 gap-2">
                {availableDeliveryOptions.map((option) => {
                  const selected = deliveryMethod === option.id;
                  const Icon = option.Icon;

                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-2.5 transition ${
                        selected
                          ? "border-amber-400 bg-amber-50"
                          : "border-neutral-200 hover:border-amber-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value={option.id}
                        checked={selected}
                        onChange={() => setDeliveryMethod(option.id)}
                        className="sr-only"
                      />
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 shadow-sm">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-neutral-900">
                          {option.label}
                        </span>
                        <span className="block truncate text-[10px] text-neutral-500">
                          {option.detail}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1.5 text-xs font-semibold text-neutral-800">
                Payment method
              </legend>

              <div className="grid grid-cols-2 gap-2">
                {availablePaymentOptions.map((option) => {
                  const selected = paymentMethod === option.id;
                  const Icon = option.Icon;

                  return (
                    <label
                      key={option.id}
                      className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 transition ${
                        selected
                          ? "border-amber-400 bg-amber-50"
                          : "border-neutral-200 hover:border-amber-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(option.id)}
                        className="sr-only"
                      />
                      <Icon size={17} className="shrink-0 text-amber-700" />
                      <span className="text-xs font-medium text-neutral-900">
                        {option.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="min-h-11 w-full rounded-full bg-amber-300 px-5 text-sm font-bold text-neutral-950 transition hover:bg-amber-400 disabled:cursor-wait disabled:opacity-60"
            >
              {submitting ? "Reserving..." : "Confirm reservation"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}