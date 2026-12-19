import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { MOBILE_NAV_ITEMS, NAV_ITEMS } from "@/constants";
import { Header } from ".";

describe("Header", () => {
  it("renders the main navigation", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Principal" });
    for (const item of NAV_ITEMS) {
      expect(within(nav).getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        item.href,
      );
    }
  });

  it("opens the mobile menu", async () => {
    render(<Header />);
    const toggle = screen.getByRole("button", { name: "Abrir menu" });

    await userEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const mobileNav = await screen.findByRole("navigation", { name: "Menu móvel" });
    expect(within(mobileNav).getAllByRole("link")).toHaveLength(MOBILE_NAV_ITEMS.length);
  });
});
