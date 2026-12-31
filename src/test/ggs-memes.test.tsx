import { describe, expect, it } from "vitest";
import { ggsMemes } from "@/routes/index";

describe("GGS Christmas meme slides", () => {
  it("shows the final prices after the 30% discount", () => {
    const prices = Object.fromEntries(ggsMemes.flatMap((slide) => slide.offers.map((offer) => [offer.name.toLowerCase(), offer.price])));
    expect(prices).toEqual({
      "nail art": 35000,
      massage: 63000,
      creambath: 56000,
      menipedi: 84000,
      "waxing ketiak": 35000,
      "lulur scrub badan": 56000,
      "masker badan": 42000,
      "lulur + masker": 84000,
      "totok wajah + masker": 45500,
      "perming cowok": 175000,
      "keratin smoothing cowok": 210000,
    });
  });

  it("names the three collaborators on the cover", () => {
    expect(ggsMemes[0]?.collab?.join(" x ")).toBe("Nempo x GGS x Kala Muda");
  });

  it("plays the cover as a video and keeps the still poster as its fallback", () => {
    const cover = ggsMemes[0];
    expect(cover?.video).toMatch(/\.mp4$/);
    expect(cover?.videoDownload).toMatch(/\.mp4$/);
    expect(cover?.image).toMatch(/\.jpg$/);
    expect(ggsMemes.slice(1).some((slide) => slide.video)).toBe(false);
  });
});
