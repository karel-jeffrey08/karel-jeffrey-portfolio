"use client";

import dynamic from "next/dynamic";

const ThreeBackgroundInner = dynamic(
  () => import("./ThreeBackgroundInner").then((mod) => mod.ThreeBackgroundInner),
  { ssr: false }
);

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
      <ThreeBackgroundInner />
    </div>
  );
}
