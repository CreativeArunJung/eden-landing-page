"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const currentImage = useMemo(() => images[active], [active, images]);

  function move(direction: -1 | 1) {
    setActive((value) => (value + direction + images.length) % images.length);
  }

  return (
    <div className="rounded-lg border border-orange-100 bg-white p-4 shadow-soft">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-orange-100 bg-white">
        <Image src={currentImage} alt={name} fill className="object-contain p-4" priority />
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => move(-1)}
          className="focus-ring absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => move(1)}
          className="focus-ring absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            type="button"
            aria-label={`Show product image ${index + 1}`}
            key={image}
            onClick={() => setActive(index)}
            className={`focus-ring aspect-square overflow-hidden rounded-md border bg-white transition ${
              active === index ? "border-ember ring-2 ring-orange-200" : "border-orange-100"
            }`}
          >
            <Image src={image} alt={`${name} ${index + 1}`} width={180} height={180} className="h-full w-full object-contain p-2" />
          </button>
        ))}
      </div>
    </div>
  );
}
