import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { SERVICE_OPTIONS } from "@/constants";
import { ServicePicker } from ".";

describe("ServicePicker", () => {
  it("renders one radio per service", () => {
    render(<ServicePicker />);

    expect(screen.getAllByRole("radio")).toHaveLength(SERVICE_OPTIONS.length);
  });

  it("marks the selected service as checked", () => {
    render(<ServicePicker value="Storymaker" />);

    expect(screen.getByRole("radio", { name: "Storymaker" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("radio", { name: "Edição" })).toHaveAttribute("aria-checked", "false");
  });

  it("calls onChange with the full service name", async () => {
    const onChange = vi.fn();
    render(<ServicePicker onChange={onChange} />);

    await userEvent.click(screen.getByRole("radio", { name: "Videomaker" }));

    expect(onChange).toHaveBeenCalledWith("Videomaker mobile");
  });
});
