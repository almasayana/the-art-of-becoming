import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LANGS, type Lang } from "@/content/site";
import { LangCtx } from "@/components/film/lang";
import { Chrome } from "@/components/film/Chrome";
import { Film } from "@/components/film/Chapters";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && LANGS.includes(saved)) setLangState(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("lang", l); };
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="grain">
        <Chrome />
        <Film />
      </div>
    </LangCtx.Provider>
  );
}
