import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { scrollToId, setupCleanAnchors } from "./anchors";

describe("scrollToId", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("scrolls to the top when the id is empty", () => {
    expect(scrollToId("")).toBe(true);
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });

  it("scrolls the matching element into view", () => {
    document.body.innerHTML = '<section id="servicos"></section>';
    const section = document.getElementById("servicos") as HTMLElement;

    expect(scrollToId("servicos")).toBe(true);
    expect(section.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });

  it("returns false when the element does not exist", () => {
    expect(scrollToId("nope")).toBe(false);
  });
});

describe("setupCleanAnchors", () => {
  let cleanup: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML =
      '<a id="link" href="#servicos">Serviços</a><a id="missing" href="#outro">Outro</a><section id="servicos"></section>';
    history.replaceState(null, "", "/#inicio");
    cleanup = setupCleanAnchors();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    document.body.innerHTML = "";
    history.replaceState(null, "", "/");
  });

  it("scrolls without adding the hash to the url", () => {
    const link = document.getElementById("link") as HTMLAnchorElement;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });

    link.dispatchEvent(event);
    vi.runAllTimers();

    expect(event.defaultPrevented).toBe(true);
    expect(location.hash).toBe("");
    expect(document.getElementById("servicos")?.scrollIntoView).toHaveBeenCalled();
  });

  it("ignores links to sections that do not exist", () => {
    const link = document.getElementById("missing") as HTMLAnchorElement;
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });

    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  it("ignores clicks with modifier keys", () => {
    const link = document.getElementById("link") as HTMLAnchorElement;
    const event = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      button: 0,
      ctrlKey: true,
    });

    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });
});
