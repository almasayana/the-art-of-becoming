import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LANGS, type Lang } from "@/content/site";
import { LangCtx } from "@/components/film/lang";
import { Chrome } from "@/components/film/Chrome";
import { Film } from "@/components/film/Chapters";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Almas Ayana — The Art of Becoming" },
      { name: "description", content: "Explore Almas Ayana's cinematic portfolio: Information Systems at KBTU, creative projects, interests and future aspirations." },
      { property: "og:title", content: "Almas Ayana — The Art of Becoming" },
      { property: "og:description", content: "A story still being written: explore Ayana's education, projects and interests through seven cinematic chapters." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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
