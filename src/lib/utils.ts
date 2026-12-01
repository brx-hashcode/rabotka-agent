import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXAF(amount: number): string {
  return new Intl.NumberFormat("fr-CM", {
    style: "currency",
    currency: "XAF",
  }).format(amount);
}

/**
 * An offer's pay, in the currency the offer was posted in (formatting only,
 * no conversion). XAF/XOF or a missing currency read as « 15 000 FCFA »;
 * anything else uses the locale's narrow symbol (« 50 $ »).
 */
export function formatOfferPay(amount: number, currency?: string | null): string {
  if (!currency || currency === "XAF" || currency === "XOF") {
    return formatXAF(amount);
  }
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? "";
  const b = parts[1]?.[0] ?? "";
  
  return (a + b).toUpperCase().slice(0, 2) || "?";
}
