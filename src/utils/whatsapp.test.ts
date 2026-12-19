import dayjs from "dayjs";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WA_GREETING, WA_NUMBER } from "@/constants";
import { buildQuoteMessage, openInNewTab, waLink } from "./whatsapp";

describe("waLink", () => {
  it("uses the default greeting", () => {
    expect(waLink()).toBe(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_GREETING)}`);
  });

  it("encodes a custom message", () => {
    expect(waLink("Oi & tchau")).toBe(`https://wa.me/${WA_NUMBER}?text=Oi%20%26%20tchau`);
  });
});

describe("buildQuoteMessage", () => {
  it("builds the message with only the required fields", () => {
    const message = buildQuoteMessage({
      service: "Storymaker",
      event: "Aniversário",
      name: "  Maria  ",
    });

    expect(message).toBe(
      [WA_GREETING, "", "*Nome:* Maria", "*Serviço:* Storymaker", "*Evento:* Aniversário"].join(
        "\n",
      ),
    );
  });

  it("includes date, location and message when provided", () => {
    const message = buildQuoteMessage({
      service: "Videomaker mobile",
      event: "Formatura",
      name: "Ana",
      date: dayjs("2027-03-15"),
      location: " Caçari ",
      message: " Quero stories ",
    });

    expect(message.split("\n")).toEqual([
      WA_GREETING,
      "",
      "*Nome:* Ana",
      "*Serviço:* Videomaker mobile",
      "*Evento:* Formatura",
      "*Data:* 15/03/2027",
      "*Local:* Caçari",
      "",
      "Quero stories",
    ]);
  });

  it("ignores blank optional fields", () => {
    const message = buildQuoteMessage({
      service: "Storymaker",
      event: "Casamento",
      name: "Bia",
      date: null,
      location: "   ",
      message: "",
    });

    expect(message).not.toContain("*Local:*");
    expect(message).not.toContain("*Data:*");
    expect(message.endsWith("*Evento:* Casamento")).toBe(true);
  });
});

describe("openInNewTab", () => {
  const originalLocation = window.location;

  afterEach(() => {
    Object.defineProperty(window, "location", { configurable: true, value: originalLocation });
  });

  it("opens a new tab and detaches the opener", () => {
    const newWindow = { opener: window } as unknown as Window;
    const open = vi.spyOn(window, "open").mockReturnValue(newWindow);

    openInNewTab("https://wa.me/1");

    expect(open).toHaveBeenCalledWith("https://wa.me/1", "_blank");
    expect(newWindow.opener).toBeNull();
  });

  it("falls back to the current tab when popups are blocked", () => {
    vi.spyOn(window, "open").mockReturnValue(null);
    Object.defineProperty(window, "location", { configurable: true, value: { href: "" } });

    openInNewTab("https://wa.me/2");

    expect(window.location.href).toBe("https://wa.me/2");
  });
});
