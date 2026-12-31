import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";

// Slide New Year memakai kepala yang sama dengan slide lain: NEMPO.ID · Creative Company, tanpa "× Kala Muda".
describe("New Year slide header", () => {
  it("shows Creative Company and not Kala Muda", () => {
    render(<Index selectedSlide={29} />);
    const slide = screen.getByRole("article");
    expect(slide.textContent).toContain("Creative Company");
    expect(slide.textContent).not.toContain("Kala Muda");
  });
});
