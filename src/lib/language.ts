import { LANGS, type Lang } from "@/content/site";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && LANGS.some((lang) => lang === value);
}

export function readLanguage(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    return isLang(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

export function saveLanguage(lang: Lang): void {
  try {
    localStorage.setItem("lang", lang);
  } catch {
    // The selection still works for this visit when browser storage is unavailable.
  }
}