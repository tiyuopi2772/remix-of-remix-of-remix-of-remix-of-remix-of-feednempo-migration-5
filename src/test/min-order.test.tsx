import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Index } from "@/routes/index";
import orderVideoHd from "@/assets/nempo-slide-31-video-hd.mp4.asset.json";
import orderVideoStory from "@/assets/nempo-slide-31-video-story.mp4.asset.json";

// Malam New Year di Good Story Cafe: minimal order Rp100.000 per orang.
describe("New Year minimum order slide", () => {
  it("states a minimum order of Rp100.000 per person", () => {
    render(<Index selectedSlide={31} />);
    const card = screen.getByRole("region", { name: "Minimal order" });
    expect(within(card).getByRole("heading", { name: "Minimal Order" })).toBeTruthy();
    expect(within(card).getByText("Rp100.000")).toBeTruthy();
    expect(within(card).getByText("per orang")).toBeTruthy();
  });

  it("plays the animated version on the slide and offers the high-resolution file as the download", () => {
    const { container } = render(<Index selectedSlide={31} />);
    const src = container.querySelector("video")?.getAttribute("src");
    expect(src).toMatch(/\.mp4$/);
    const link = screen.getByRole("link", { name: "Download video" });
    expect(link.getAttribute("href")).toBe(orderVideoHd.url);
    expect(src).not.toBe(orderVideoHd.url);
    expect(link.getAttribute("download")).toBe("nempo-slide-31.mp4");
  });

  it("offers a separate story-format video for the minimum order slide", () => {
    render(<Index selectedSlide={31} />);
    const link = screen.getByRole("link", { name: "Video story" });
    expect(link.getAttribute("href")).toBe(orderVideoStory.url);
    expect(link.getAttribute("href")).not.toBe(orderVideoHd.url);
    expect(link.getAttribute("download")).toBe("nempo-slide-31-story.mp4");
  });
});
