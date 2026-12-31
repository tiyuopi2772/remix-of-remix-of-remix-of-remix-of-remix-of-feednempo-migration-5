import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

const REGISTRATION_URL = "https://www.nempogarut.com/";

// Pendaftaran happens on nempogarut.com: every "Daftar Sekarang!" button in the
// deck must open that address instead of the WhatsApp number in the footer.
describe("Registration links", () => {
  it("points every Daftar Sekarang! button at nempogarut.com", () => {
    const { rerender } = render(<Index selectedSlide={2} />);
    for (const selectedSlide of [2, 8]) {
      rerender(<Index selectedSlide={selectedSlide} />);
      expect(screen.getByRole("link", { name: /Daftar Sekarang/i })).toHaveAttribute("href", REGISTRATION_URL);
    }
  });
});
