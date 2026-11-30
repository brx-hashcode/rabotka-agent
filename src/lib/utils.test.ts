import { describe, expect, it } from "vitest";
import { formatOfferPay } from "./utils";

const plain = (s: string) => s.replace(/[  ]/g, " ");

describe("formatOfferPay", () => {
  it("reads XAF, XOF and a missing currency as FCFA", () => {
    expect(plain(formatOfferPay(15000, "XAF"))).toBe(plain(formatOfferPay(15000)));
    expect(plain(formatOfferPay(15000, "XOF"))).toBe(plain(formatOfferPay(15000, "XAF")));
  });

  it("uses the narrow symbol for other currencies", () => {
    expect(plain(formatOfferPay(50, "USD"))).toBe("50 $");
  });

  it("shows decimals only when the amount has some", () => {
    expect(plain(formatOfferPay(50.5, "USD"))).toBe("50,50 $");
  });
});
