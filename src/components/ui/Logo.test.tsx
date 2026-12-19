import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Logo } from "./Logo";

describe("Logo", () => {
  it("shows the brand name and tagline", () => {
    render(<Logo />);

    expect(screen.getByText("JN")).toBeInTheDocument();
    expect(screen.getByText("MOTION MAKER")).toBeInTheDocument();
    expect(screen.getByText("STORYMAKER · VIDEOMAKER")).toBeInTheDocument();
  });

  it("supports a larger size", () => {
    render(<Logo size="lg" />);

    expect(screen.getByText("JN")).toHaveClass("text-[1.9rem]");
  });
});
