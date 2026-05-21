"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import { formatCurrency, product } from "@/lib/product";

type Errors = Record<string, string>;

function numberParam(value: string | null, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

function CheckoutForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  const orderDefaults = useMemo(() => {
    const variant = product.variants.find((item) => item.id === params.get("variantId")) || product.variants[1];
    const quantity = Math.max(1, Math.floor(numberParam(params.get("quantity"), 1)));
    const pricePerPiece = numberParam(params.get("pricePerPiece"), variant.offerPrice);
    const deliveryFee = numberParam(params.get("deliveryFee"), variant.deliveryFee);
    const totalPrice = numberParam(params.get("totalPrice"), quantity * pricePerPiece + deliveryFee);
    return {
      productName: params.get("productName") || variant.productName,
      quantity,
      pricePerPiece,
      deliveryFee,
      totalPrice
    };
  }, [params]);

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setErrors({});
    setServerError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      customerName: String(formData.get("customerName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      location: String(formData.get("location") || ""),
      productName: orderDefaults.productName,
      quantity: orderDefaults.quantity,
      pricePerPiece: orderDefaults.pricePerPiece,
      deliveryFee: orderDefaults.deliveryFee,
      totalPrice: orderDefaults.totalPrice,
      notes: ""
    };

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setServerError(result.message || "Order submission failed. Please try again.");
        return;
      }

      const thankYouParams = new URLSearchParams({
        orderId: result.orderId,
        productName: payload.productName,
        quantity: String(payload.quantity),
        totalPrice: String(payload.totalPrice)
      });
      window.location.href = `/thank-you?${thankYouParams.toString()}`;
    } catch {
      setServerError("Order submission failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submitOrder} className="rounded-lg border border-orange-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="customerName" error={errors.customerName} />
        <Field label="Phone Number" name="phone" error={errors.phone} />
        <Field label="Email Address" name="email" type="email" error={errors.email} />
        <Field label="Exact Location" name="location" placeholder="Kindly share your exact location" error={errors.location} />
      </div>

      <div className="mt-8 rounded-lg bg-cream p-5">
        <h2 className="text-xl font-black text-ink">Order Summary</h2>
        <div className="mt-4 grid gap-3 text-sm">
          <SummaryRow label="Product Name" value={orderDefaults.productName} />
          <SummaryRow label="Quantity" value={orderDefaults.quantity} />
          <SummaryRow label="Price Per Piece" value={formatCurrency(orderDefaults.pricePerPiece)} />
          <SummaryRow label="Delivery Fee" value={formatCurrency(orderDefaults.deliveryFee)} />
          <SummaryRow label="Total Price" value={formatCurrency(orderDefaults.totalPrice)} strong />
          <SummaryRow label="Payment Method" value="Cash On Delivery" />
        </div>
      </div>

      {serverError ? <p className="mt-5 rounded-md bg-red-50 p-4 text-sm font-bold text-red-700">{serverError}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="focus-ring mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-ember px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
        {loading ? "Submitting Order..." : "Order Now"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", placeholder, error }: { label: string; name: string; type?: string; placeholder?: string; error?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-ink">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="focus-ring mt-2 h-12 w-full rounded-md border border-orange-100 bg-white px-4 text-ink shadow-sm"
      />
      {error ? <span className="mt-2 block text-sm font-bold text-red-700">{error}</span> : null}
    </label>
  );
}

function SummaryRow({ label, value, strong }: { label: string; value: string | number; strong?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 border-b border-orange-100 pb-3 ${strong ? "text-lg font-black text-orange-600" : "text-stone-700"}`}>
      <span>{label}</span>
      <span className="text-right font-bold">{value}</span>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-cream py-8 sm:py-12">
      <div className="section-shell max-w-4xl">
        <Link href="/" className="focus-ring inline-flex items-center gap-2 rounded-md px-1 py-2 text-sm font-bold text-orange-700">
          <ArrowLeft className="h-4 w-4" />
          Back to product
        </Link>
        <div className="mt-6">
          <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Secure COD checkout</p>
          <h1 className="mt-3 text-3xl font-black text-ink sm:text-5xl">Complete your order</h1>
          <p className="mt-4 max-w-2xl leading-7 text-stone-700">Enter your details and our sales representative will call you soon to confirm your Cash On Delivery order.</p>
        </div>
        <div className="mt-8">
          <Suspense fallback={<div className="rounded-lg bg-white p-8">Loading checkout...</div>}>
            <CheckoutForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
