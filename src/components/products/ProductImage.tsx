"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ProductImage({
  src,
  alt,
  className = "",
  priority = false,
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#F7F8F7] text-[#FF3F5D]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShoppingBag className="mb-1.5 h-8 w-8" aria-hidden="true" />
        <span className="px-3 text-center text-xs font-medium text-[#5E6461]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loading={priority ? "eager" : "lazy"}
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setFailed(true)}
      className={`object-contain p-2 transition-transform duration-500 ${className}`}
    />
  );
}
