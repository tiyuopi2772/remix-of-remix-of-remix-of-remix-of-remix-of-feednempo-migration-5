import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";

// Malam New Year di Good Story Cafe: minimal order Rp100.000 per orang.
describe("New Year minimum order slide", () => {
  it("states a minimum order of Rp100.000 per person", () => {
    render(<Index selectedSlide={31} />);
    const card = screen.getByRole("region", { name: "Minimal order" });
    expect(within(card).getByRole("heading", { name: "Minimal Order" })).toBeTruthy();
    expect(within(card).getByText("Rp100.000")).toBeTruthy();
    expect(within(card).getByText("per orang")).toBeTruthy();
  });
});
