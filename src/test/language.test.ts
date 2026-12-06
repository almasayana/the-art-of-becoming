import { afterEach, describe, expect, it, vi } from "vitest";
import { isLang, readLanguage, saveLanguage } from "@/lib/language";

afterEach(() => { vi.restoreAllMocks(); localStorage.clear(); });

describe("Language storage", () => {
  it.each(["en", "ru", "kk"])("accepts stored %s", (lang) => {
    localStorage.setItem("lang", lang);
    expect(readLanguage()).toBe(lang);
  });
  it.each(["fr", "EN", "", "null"])("rejects unsupported stored value %s", (lang) => {
    localStorage.setItem("lang", lang);
    expect(isLang(lang)).toBe(false);
    expect(readLanguage()).toBe("en");
  });
  it("defaults to English if reading storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new DOMException("Blocked", "SecurityError"); });
    expect(readLanguage()).toBe("en");
  });
  it("does not throw if saving a selection is blocked", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Full", "QuotaExceededError"); });
    expect(() => saveLanguage("kk")).not.toThrow();
  });
  it("persists a valid selection", () => {
    saveLanguage("ru");
    expect(localStorage.getItem("lang")).toBe("ru");
  });
});