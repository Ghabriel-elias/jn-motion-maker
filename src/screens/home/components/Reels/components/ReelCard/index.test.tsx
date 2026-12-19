import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import type { Reel } from "@/types";
import { ReelCard } from ".";

const baseReel: Reel = {
  id: "formanda",
  title: "Marina Farmacêutica",
  tag: "Formatura",
  alt: "Formanda sorrindo",
  url: "https://www.instagram.com/reel/abc/",
};

describe("ReelCard", () => {
  it("renders a button that plays reels with video", async () => {
    const onPlay = vi.fn();
    const reel = { ...baseReel, video: "/videos/formatura.mp4" };
    render(<ReelCard reel={reel} onPlay={onPlay} />);

    const button = screen.getByRole("button", { name: `Assistir: ${reel.title}` });
    await userEvent.click(button);

    expect(onPlay).toHaveBeenCalledWith(reel);
    expect(screen.getByText("Assistir aqui")).toBeInTheDocument();
  });

  it("plays the preview on hover and pauses on leave", async () => {
    const reel = { ...baseReel, video: "/videos/formatura.mp4" };
    const { container } = render(<ReelCard reel={reel} onPlay={vi.fn()} />);
    const video = container.querySelector("video") as HTMLVideoElement;

    await userEvent.hover(screen.getByRole("button"));
    expect(video.play).toHaveBeenCalled();

    await userEvent.unhover(screen.getByRole("button"));
    expect(video.pause).toHaveBeenCalled();
  });

  it("links to Instagram when the reel has no video", () => {
    render(<ReelCard reel={baseReel} onPlay={vi.fn()} />);

    const link = screen.getByRole("link", { name: `${baseReel.title} – ver no Instagram` });
    expect(link).toHaveAttribute("href", baseReel.url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
