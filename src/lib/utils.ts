import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const springTransition = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.8,
};

export const appleEase = [0.25, 0.1, 0.25, 1] as const;
