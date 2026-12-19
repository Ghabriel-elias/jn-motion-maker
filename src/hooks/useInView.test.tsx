import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { intersectionObservers } from "@/test/setup";
import { useInView } from "./useInView";

function Probe() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return <div ref={ref}>{inView ? "visible" : "hidden"}</div>;
}

describe("useInView", () => {
  it("turns true once the element intersects and stops observing", () => {
    render(<Probe />);
    expect(screen.getByText("hidden")).toBeInTheDocument();

    const observer = intersectionObservers.at(-1);
    act(() => observer?.trigger(true));

    expect(screen.getByText("visible")).toBeInTheDocument();
    expect(observer?.disconnected).toBe(true);
  });

  it("stays false while the element is outside the viewport", () => {
    render(<Probe />);

    act(() => intersectionObservers.at(-1)?.trigger(false));

    expect(screen.getByText("hidden")).toBeInTheDocument();
  });
});
