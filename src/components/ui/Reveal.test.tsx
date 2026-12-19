import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { intersectionObservers } from "@/test/setup";
import { Reveal } from "./Reveal";

describe("Reveal", () => {
  it("renders the chosen element with the delay class", () => {
    render(
      <ul>
        <Reveal as="li" delay={2} className="extra">
          Item
        </Reveal>
      </ul>,
    );

    const item = screen.getByRole("listitem");
    expect(item).toHaveClass("reveal", "reveal-delay-2", "extra");
    expect(item).not.toHaveAttribute("data-in");
  });

  it("marks the element as visible after it enters the viewport", () => {
    render(<Reveal>Conteúdo</Reveal>);

    act(() => intersectionObservers.at(-1)?.trigger(true));

    expect(screen.getByText("Conteúdo")).toHaveAttribute("data-in", "");
  });
});
