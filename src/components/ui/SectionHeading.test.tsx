import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders kicker, title and subtitle", () => {
    render(<SectionHeading kicker="Serviços" title="Três jeitos" sub="Do evento ao feed" />);

    expect(screen.getByText("Serviços")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Três jeitos" })).toBeInTheDocument();
    expect(screen.getByText("Do evento ao feed")).toBeInTheDocument();
  });

  it("uses dark text on light backgrounds", () => {
    render(<SectionHeading light kicker="Para quem" title="Eventos" />);

    expect(screen.getByRole("heading", { name: "Eventos" })).toHaveClass("text-night");
  });

  it("centers the content when asked", () => {
    const { container } = render(<SectionHeading align="center" kicker="Kicker" title="Título" />);

    expect(container.firstElementChild).toHaveClass("mx-auto", "text-center");
  });
});
