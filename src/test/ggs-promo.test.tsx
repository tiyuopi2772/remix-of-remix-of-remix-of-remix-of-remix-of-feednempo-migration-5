import { describe, expect, it } from "vitest";
import { ggsPromo } from "@/routes/index";

describe("GGS Hair Studio promo", () => {
  it("offers 30% off until the end of December 2026", () => {
    expect(ggsPromo.discount).toBe(30);
    expect(ggsPromo.until).toBe("31 Desember 2026");
  });

  it("lists the four claim steps in order: site, promo, service, data to WhatsApp", () => {
    expect(ggsPromo.steps).toHaveLength(4);
    expect(ggsPromo.steps[0]?.text).toContain("www.nempogarut.com");
    expect(ggsPromo.steps[1]?.text).toMatch(/banner promo atau menu promo/i);
    expect(ggsPromo.steps[2]?.title).toMatch(/layanan/i);
    expect(ggsPromo.steps[3]?.text).toMatch(/WhatsApp/);
  });
});
