import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import HomeScreen from ".";

const SECTION_IDS = [
  "inicio",
  "servicos",
  "reels",
  "eventos",
  "processo",
  "sobre",
  "duvidas",
  "orcamento",
  "contato",
];

describe("HomeScreen", () => {
  it("renders every section", () => {
    const { container } = render(<HomeScreen />);

    for (const id of SECTION_IDS) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("opens the featured reel from the hero", async () => {
    render(<HomeScreen />);

    await userEvent.click(screen.getByRole("button", { name: /Assistir com som/ }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("dialog").querySelector("video")).toBeInTheDocument();
  });
});
