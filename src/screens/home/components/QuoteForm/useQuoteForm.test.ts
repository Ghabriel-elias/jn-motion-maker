import { renderHook } from "@testing-library/react";
import dayjs from "dayjs";
import { describe, expect, it, vi } from "vitest";

import { WA_NUMBER } from "@/constants";
import { useQuoteForm } from "./useQuoteForm";

describe("useQuoteForm", () => {
  it("opens WhatsApp with the quote message", () => {
    const open = vi.spyOn(window, "open").mockReturnValue({} as Window);
    const { result } = renderHook(() => useQuoteForm());

    result.current.submit({ service: "Storymaker", event: "Aniversário", name: "Maria" });

    const [url, target] = open.mock.calls[0] ?? [];
    expect(target).toBe("_blank");
    expect(String(url)).toContain(`https://wa.me/${WA_NUMBER}?text=`);
    expect(decodeURIComponent(String(url))).toContain("*Nome:* Maria");
  });

  it("blocks dates before today", () => {
    const { result } = renderHook(() => useQuoteForm());

    expect(result.current.isPastDate(dayjs().subtract(1, "day"))).toBe(true);
    expect(result.current.isPastDate(dayjs())).toBe(false);
    expect(result.current.isPastDate(dayjs().add(1, "day"))).toBe(false);
  });
});
