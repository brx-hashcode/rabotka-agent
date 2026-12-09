import { describe, expect, it } from "vitest";
import { isFull, seatsLabel } from "./job-labels";

describe("seats", () => {
  it("counts the places left", () => {
    expect(seatsLabel(2)).toBe("2 places");
    expect(seatsLabel(0)).toBe("Complet");
    expect(isFull(0)).toBe(true);
  });

  it("is never full on an offer without a number of posts", () => {
    expect(isFull(null)).toBe(false);
    expect(seatsLabel(null)).toBe("Places non précisées");
  });
});
