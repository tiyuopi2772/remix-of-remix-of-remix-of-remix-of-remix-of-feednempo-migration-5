import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";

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
});
