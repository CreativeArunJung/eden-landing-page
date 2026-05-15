"use client";

import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { formatCurrency, product } from "@/lib/product";
import { ButtonLink } from "./ButtonLink";

export function QuantityOrderBox() {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState("q6-3-in-1");
  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId) || product.variants[1];
  const unitPrice = selectedVariant.offerPrice;
  const deliveryFee = selectedVariant.deliveryFee;
  const subtotal = quantity * unitPrice;
  const total = subtotal + deliveryFee;
  const checkoutHref = useMemo(() => {
    const params = new URLSearchParams({
      productName: selectedVariant.productName,
      variantId: selectedVariant.id,
      quantity: String(quantity),
      pricePerPiece: String(unitPrice),
      deliveryFee: String(deliveryFee),
      totalPrice: String(total)
    });
    return `/checkout?${params.toString()}`;
  }, [quantity, total, unitPrice, deliveryFee, selectedVariant]);

  return (
    <div className="rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Choose your package</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {product.variants.map((variant) => {
            const isSelected = variant.id === selectedVariant.id;
            return (
              <button
                type="button"
                key={variant.id}
                onClick={() => setSelectedVariantId(variant.id)}
                className={`focus-ring rounded-lg border p-4 text-left transition ${
                  isSelected ? "border-ember bg-orange-50 ring-2 ring-orange-200" : "border-orange-100 bg-white hover:border-orange-300"
                }`}
                aria-pressed={isSelected}
              >
                <span className="block font-black text-ink">{variant.label}</span>
                <span className="mt-2 block text-sm text-stone-500 line-through">{formatCurrency(variant.actualPrice)}</span>
                <span className="block text-2xl font-black text-orange-600">{formatCurrency(variant.offerPrice)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mt-8 text-sm font-bold uppercase tracking-wide text-orange-700">Cash On Delivery offer</p>
          <h3 className="mt-2 text-2xl font-black text-ink">{selectedVariant.productName}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">{selectedVariant.summary}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-stone-500 line-through">{formatCurrency(selectedVariant.actualPrice)}</p>
          <p className="text-3xl font-black text-orange-600">{formatCurrency(unitPrice)}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        {product.benefits.slice(0, 5).map((benefit) => (
          <div key={benefit} className="flex gap-3 text-sm text-stone-700">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ember" />
            <span>{benefit}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-lg bg-cream p-4">
        <span className="font-bold">Quantity</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-orange-100 bg-white text-ink"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-8 text-center text-lg font-black">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => value + 1)}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md border border-orange-100 bg-white text-ink"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <div className="flex justify-between">
          <span>{selectedVariant.deliveryLabel}</span>
          <strong>{formatCurrency(deliveryFee)}</strong>
        </div>
        <div className="flex justify-between border-t border-orange-100 pt-3 text-lg">
          <span className="font-black">Total</span>
          <strong className="text-orange-600">{formatCurrency(total)}</strong>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={checkoutHref}>Purchase Now</ButtonLink>
        <ButtonLink href={checkoutHref} variant="secondary">
          Buy Now
        </ButtonLink>
      </div>
    </div>
  );
}
