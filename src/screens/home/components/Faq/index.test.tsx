import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { FAQ } from "@/constants";
import { Faq } from ".";

describe("Faq", () => {
  it("lists every question with the first one open", () => {
    render(<Faq />);

    for (const item of FAQ) {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    }
    expect(screen.getByText(FAQ[0]!.answer)).toBeVisible();
  });

  it("opens another answer when its question is clicked", async () => {
    render(<Faq />);
    const second = FAQ[1]!;

    await userEvent.click(screen.getByText(second.question));

    expect(await screen.findByText(second.answer)).toBeInTheDocument();
  });
});
