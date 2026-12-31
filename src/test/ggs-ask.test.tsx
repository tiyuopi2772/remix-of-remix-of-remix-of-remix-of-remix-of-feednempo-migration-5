import { describe, expect, it } from "vitest";
import { ggsAsk } from "@/routes/index";

describe("GGS ask slide", () => {
  it("asks which treatment and points to the website", () => {
    expect(ggsAsk.title.join(" ")).toBe("Kalian mau treatment apa?");
    expect(ggsAsk.site).toBe("www.nempogarut.com");
  });

  it("does not list treatment choices", () => {
    expect(ggsAsk).not.toHaveProperty("options");
  });
});
