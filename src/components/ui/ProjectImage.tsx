"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ProjectImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function ProjectImage({
  src,
  alt,
  priority = false,
  className,
}: ProjectImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/10 via-white/5 to-black/40",
          className
        )}
        aria-label={alt}
      >
        <span className="text-accent text-sm font-medium px-6 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 bg-white/[0.04] animate-pulse" aria-hidden="true" />
      )}
      {/* Native img — loads reliably on all devices without Next.js optimizer */}
      <img
        src={src}
        alt={alt}
        width={800}
        height={450}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-all duration-700",
          loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]",
          className
        )}
      />
    </>
  );
}
