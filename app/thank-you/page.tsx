"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, Home } from "lucide-react";
import { formatCurrency } from "@/lib/product";

function ThankYouContent() {
  const params = useSearchParams();
  const productName = params.get("productName") || "Samson Q6 3-in-1 Dynamic Microphone Pack";
  const quantity = params.get("quantity") || "1";
  const totalPrice = Number(params.get("totalPrice") || 0);
  const orderId = params.get("orderId");

  return (
    <div className="rounded-lg border border-orange-100 bg-white p-6 text-center shadow-soft sm:p-10">
      <CheckCircle2 className="mx-auto h-16 w-16 text-orange-600" />
      <h1 className="mt-5 text-4xl font-black text-ink">Thank you for your order!</h1>
      <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-700">Our sales representative will call you soon to confirm your order.</p>

      <div className="mx-auto mt-8 max-w-xl rounded-lg bg-cream p-5 text-left">
        {orderId ? <Row label="Order ID" value={orderId} /> : null}
        <Row label="Product ordered" value={productName} />
        <Row label="Quantity" value={quantity} />
        <Row label="Total price" value={totalPrice ? formatCurrency(totalPrice) : "Confirmed during call"} />
        <Row label="Payment method" value="Cash On Delivery" />
      </div>

      <Link
        href="/"
        className="focus-ring mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ember px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-orange-600"
      >
        <Home className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-orange-100 py-3 text-sm last:border-0">
      <span className="text-stone-600">{label}</span>
      <span className="text-right font-black text-ink">{value}</span>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="flex min-h-screen items-center bg-cream py-10">
      <div className="section-shell max-w-3xl">
        <Suspense fallback={<div className="rounded-lg bg-white p-8">Loading order...</div>}>
          <ThankYouContent />
        </Suspense>
      </div>
    </main>
  );
}
