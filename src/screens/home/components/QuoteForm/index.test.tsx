import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { QuoteForm } from ".";

describe("QuoteForm", () => {
  it("shows validation messages and does not open WhatsApp when empty", async () => {
    const open = vi.spyOn(window, "open");
    render(<QuoteForm />);

    await userEvent.click(screen.getByRole("button", { name: /Enviar pelo WhatsApp/ }));

    expect(await screen.findByText("Escolha um serviço.")).toBeInTheDocument();
    expect(screen.getByText("Escolha o tipo de evento.")).toBeInTheDocument();
    expect(screen.getByText("Conte como posso te chamar.")).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
  });

  it("opens WhatsApp with the filled values", async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, "open").mockReturnValue({} as Window);
    render(<QuoteForm />);

    await user.click(screen.getByRole("radio", { name: "Storymaker" }));
    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByTitle("Formatura"));
    await user.type(screen.getByPlaceholderText("Ex.: Maria Silva"), "Ana");
    await user.click(screen.getByRole("button", { name: /Enviar pelo WhatsApp/ }));

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    const message = decodeURIComponent(String(open.mock.calls[0]?.[0]));
    expect(message).toContain("*Nome:* Ana");
    expect(message).toContain("*Serviço:* Storymaker");
    expect(message).toContain("*Evento:* Formatura");
  });
});
