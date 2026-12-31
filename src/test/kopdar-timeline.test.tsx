import { describe, expect, it } from "vitest";
import { kopdarTimeline } from "@/routes/index";

describe("Proposed January 2027 regional meetups", () => {
  it("starts the schedule at week 1 and runs the four regions in order", () => {
    expect(kopdarTimeline.map(({ region, week }) => ({ region, week }))).toEqual([
      { region: "Garut", week: 1 },
      { region: "Bandung", week: 2 },
      { region: "Tasikmalaya", week: 3 },
      { region: "Bogor", week: 4 },
    ]);
  });

  it("leaves all four dates unconfirmed", () => {
    expect(kopdarTimeline.map((event) => event.date)).toEqual([null, null, null, null]);
  });

  it("leaves all four cafes unconfirmed", () => {
    expect(kopdarTimeline.map((event) => event.cafe)).toEqual([null, null, null, null]);
  });
});
