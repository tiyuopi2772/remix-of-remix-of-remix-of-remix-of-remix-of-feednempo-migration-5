import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";
import bajidorVideoHd from "@/assets/nempo-slide-32-video-hd.mp4.asset.json";

// Pengguna: slide 32 fokus Bajidor saja, mulai tampil 18.00, joged bareng habis Magrib.
describe("New Year Bajidor slide", () => {
  it("invites guests to dance with Bajidor after Magrib from 18.00 and names no other act", () => {
    render(<Index selectedSlide={32} />);
    const slide = screen.getByRole("article");
    expect(screen.getByRole("heading", { name: "Joged bareng Bajidor" })).toBeTruthy();
    expect(slide.textContent).toContain("Habis Magrib");
    expect(slide.textContent).toContain("Mulai 18.00");
    expect(slide.textContent).not.toMatch(/Banai|Radjata|Dityar|Sorotan Utama/i);
  });

  it("plays the dancers video on the slide and offers the high-resolution file as the download", () => {
    const { container } = render(<Index selectedSlide={32} />);
    const src = container.querySelector("video")?.getAttribute("src");
    expect(src).toMatch(/\.mp4$/);
    const link = screen.getByRole("link", { name: "Download video" });
    expect(link.getAttribute("href")).toBe(bajidorVideoHd.url);
    expect(src).not.toBe(bajidorVideoHd.url);
    expect(link.getAttribute("download")).toBe("nempo-slide-32.mp4");
  });
});
