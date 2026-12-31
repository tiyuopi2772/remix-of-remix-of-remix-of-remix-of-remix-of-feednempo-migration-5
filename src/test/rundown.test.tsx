import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index, newYearRundown } from "@/routes/index";

// Jadwal talent 31 Desember 2026 dari pengguna.
describe("New Year rundown slide", () => {
  it("lists the talent schedule in the order and at the times given", () => {
    expect(newYearRundown.map((item) => `${item.start}-${item.end} ${item.name}`)).toEqual([
      "18.10-19.20 Bajidor",
      "19.20-19.30 Jeda Salat Isya",
      "19.30-20.00 Bajidor",
      "20.00-20.30 DJ Banai",
      "20.30-21.30 Radjata",
      "21.30-22.00 DJ Banai",
      "22.00-23.00 Radjata",
      "23.00-Selesai DJ Dityar",
    ]);
  });

  it("marks only the Bajidor sessions as the highlight on slide 32", () => {
    expect(newYearRundown.filter((item) => item.highlight).map((item) => item.name)).toEqual(["Bajidor", "Bajidor"]);
    render(<Index selectedSlide={32} />);
    const rows = within(screen.getByRole("list", { name: "Rundown acara" })).getAllByRole("listitem");
    expect(rows).toHaveLength(8);
    const marked = rows.filter((row) => within(row).queryByText("★ Sorotan Utama"));
    expect(marked.map((row) => within(row).getByText("Bajidor").textContent)).toEqual(["Bajidor", "Bajidor"]);
  });
});
