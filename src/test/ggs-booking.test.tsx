import { describe, expect, it } from "vitest";
import { ggsBooking } from "@/routes/index";

describe("GGS promo closing slide", () => {
  it("gives the promo code, period and booking page", () => {
    expect(ggsBooking.code).toBe("GGSXNEMPO");
    expect(ggsBooking.discount).toBe(30);
    expect(ggsBooking.period).toContain("14 – 31 Desember 2026");
    expect(ggsBooking.url).toBe("https://www.nempogarut.com/promo-ggs-beauty");
  });

  it("requires a reservation and lists three steps ending at GGS WhatsApp", () => {
    expect(ggsBooking.terms).toEqual(["Treatment tertentu", "Wajib reservasi", "Tidak bisa dadakan"]);
    expect(ggsBooking.steps).toHaveLength(3);
    expect(ggsBooking.steps[2]?.title).toMatch(/WhatsApp GGS/);
  });
});
