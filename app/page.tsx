import Image from "next/image";
import { BadgeCheck, Headphones, Mic2, ShieldCheck, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ProductGallery } from "@/components/ProductGallery";
import { QuantityOrderBox } from "@/components/QuantityOrderBox";
import { formatCurrency, product } from "@/lib/product";

function checkoutLink() {
  const quantity = 1;
  const defaultVariant = product.variants[1];
  const pricePerPiece = defaultVariant.offerPrice;
  const deliveryFee = defaultVariant.deliveryFee;
  const totalPrice = pricePerPiece * quantity + deliveryFee;
  const params = new URLSearchParams({
    productName: defaultVariant.productName,
    variantId: defaultVariant.id,
    quantity: String(quantity),
    pricePerPiece: String(pricePerPiece),
    deliveryFee: String(deliveryFee),
    totalPrice: String(totalPrice)
  });
  return `/checkout?${params.toString()}`;
}

export default function Home() {
  const href = checkoutLink();

  return (
    <main className="min-h-screen bg-cream">
      <section className="overflow-hidden bg-[linear-gradient(135deg,#fff8ed_0%,#ffffff_52%,#ffe7cf_100%)] py-6 sm:py-10">
        <div className="section-shell">
          <header className="flex items-center justify-between gap-4">
            <Image src="/Logo.png" alt={product.brandName} width={260} height={92} className="h-12 w-auto object-contain sm:h-14" priority />
            <ButtonLink href={href}>Order Now</ButtonLink>
          </header>

          <div className="grid items-center gap-10 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Cash On Delivery available</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight text-ink sm:text-6xl">{product.headline}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">{product.subheadline}</p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">{product.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={href}>Purchase Now</ButtonLink>
                <ButtonLink href="#showcase" variant="secondary">
                  View Offer
                </ButtonLink>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.trustItems.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-md border border-orange-100 bg-white/80 p-3 text-sm font-bold text-stone-700">
                    <ShieldCheck className="h-5 w-5 text-orange-600" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex min-h-[430px] items-center justify-center rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
              <div className="absolute inset-4 rounded-lg border border-orange-100" />
              <Image src={product.heroImage} alt={product.name} width={760} height={760} className="relative z-10 max-h-[560px] w-full object-contain" priority />
            </div>
          </div>
        </div>
      </section>

      <section id="showcase" className="py-16 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <ProductGallery images={product.images} name={product.name} />
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Featured product</p>
            <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">{product.name}</h2>
            <p className="mt-4 leading-7 text-stone-700">Built for vocals, instruments, live stages, studios, worship teams, event setups, and content production where clarity and durability matter. Choose Q6 Single or the better-value Q6 3-in-1 Pack before checkout.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {product.variants.map((price) => (
                <div key={price.label} className="rounded-lg border border-orange-100 bg-white p-4">
                  <p className="font-black">{price.label}</p>
                  <p className="mt-2 text-sm text-stone-500 line-through">{formatCurrency(price.actualPrice)}</p>
                  <p className="text-2xl font-black text-orange-600">{formatCurrency(price.offerPrice)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <QuantityOrderBox />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Why buy this product</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black text-ink sm:text-4xl">Clear sound, strong build, and flexible package choices.</h2>
            </div>
            <ButtonLink href={href}>Order Now</ButtonLink>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.benefits.map((benefit, index) => {
              const Icon = index % 3 === 0 ? Mic2 : index % 3 === 1 ? BadgeCheck : Headphones;
              return (
                <div key={benefit} className="rounded-lg border border-orange-100 bg-cream p-5">
                  <Icon className="h-7 w-7 text-orange-600" />
                  <p className="mt-4 text-sm font-bold leading-6 text-stone-800">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="section-shell">
          <p className="text-sm font-bold uppercase tracking-wide text-orange-700">Customer feedback</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Trusted by performers and sound teams.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {product.testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-lg border border-orange-100 bg-white p-6 shadow-soft">
                <blockquote className="leading-7 text-stone-700">"{testimonial.quote}"</blockquote>
                <figcaption className="mt-5 font-black text-ink">{testimonial.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-wide text-orange-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-black text-ink sm:text-4xl">Common questions</h2>
          <div className="mt-8 divide-y divide-orange-100 rounded-lg border border-orange-100 bg-cream">
            {product.faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="cursor-pointer list-none font-black text-ink">{faq.question}</summary>
                <p className="mt-3 leading-7 text-stone-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white sm:py-20">
        <div className="section-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-orange-300">Final offer</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black sm:text-5xl">Order your preferred Samson Q6 package today.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/75">
              Cash On Delivery, call confirmation, and standard delivery inside Kathmandu Ring Road for {formatCurrency(product.selectedPackage.deliveryFee)}.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={href}>Buy Now</ButtonLink>
            <ButtonLink href={href} variant="secondary">
              Purchase Now
            </ButtonLink>
          </div>
        </div>
      </section>

      <footer className="bg-white py-8">
        <div className="section-shell flex flex-col gap-3 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
          <p>{product.brandName}</p>
          <p className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-orange-600" />
            Cash On Delivery orders only
          </p>
        </div>
      </footer>
    </main>
  );
}
