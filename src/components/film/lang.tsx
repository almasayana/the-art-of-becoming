import { createContext, useContext } from "react";
import type { Lang } from "@/content/site";
export const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });
export const useLang = () => useContext(LangCtx);
export const useT = () => { const { lang } = useLang(); return (t: Record<Lang, string>) => t[lang]; };
