"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  subtitle,
  title,
  description,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 sm:mb-14 md:mb-20 px-1",
        align === "center" && "text-center mx-auto max-w-3xl",
        className
      )}
    >
      {subtitle && (
        <p className="text-accent text-xs sm:text-sm md:text-base font-medium tracking-widest uppercase mb-3 sm:mb-4">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-gradient break-words">
        {title}
      </h2>
      {description && (
        <p className="mt-4 sm:mt-6 text-accent text-sm sm:text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
