import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Index } from "@/routes/index";

describe("Slide selection", () => {
  it("renders only the selected slide and requests dropdown selections", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<Index selectedSlide={1} onSelect={onSelect} />);
    expect(screen.getAllByRole("article")).toHaveLength(1);
    fireEvent.change(screen.getByRole("combobox", { name: "Pilih slide" }), { target: { value: "8" } });
    expect(onSelect).toHaveBeenCalledWith(8);
    rerender(<Index selectedSlide={8} onSelect={onSelect} />);
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("article", { name: "Slide 8: Pendaftaran Nempo Community" })).toBeInTheDocument();
  });
});