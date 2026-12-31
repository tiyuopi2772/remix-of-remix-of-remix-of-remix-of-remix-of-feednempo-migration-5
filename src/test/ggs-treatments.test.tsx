import { describe, expect, it } from "vitest";
import { ggsTreatments } from "@/routes/index";

describe("GGS treatment list slides", () => {
  it("shows treatment names only, never a price", () => {
    const texts = ggsTreatments.flatMap((slide) =>
      slide.groups.flatMap((group) => [group.name, group.note ?? "", ...group.items.flatMap((item) => (typeof item === "string" ? [item] : [item.name, item.detail]))]),
    );
    expect(texts.length).toBeGreaterThan(80);
    for (const text of texts) expect(text).not.toMatch(/\d{1,3}\.\d{3}|\bRp\b|\d+\s?K\b|%/i);
  });

  it("covers both the beauty salon and the barber", () => {
    const tags = new Set(ggsTreatments.map((slide) => slide.tag));
    expect(tags).toEqual(new Set(["GGS Beauty Salon & Spa", "GGS Barber Hairstudio"]));
  });
});
