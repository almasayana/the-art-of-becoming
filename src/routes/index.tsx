import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { metadata, type Lang } from "@/content/site";
import { readLanguage, saveLanguage } from "@/lib/language";
import { LangCtx } from "@/components/film/lang";
import { Chrome } from "@/components/film/Chrome";
import { Film } from "@/components/film/Chapters";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: metadata.title.en },
      { name: "description", content: metadata.description.en },
      { property: "og:title", content: metadata.title.en },
      { property: "og:description", content: metadata.description.en },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => { setLangState(readLanguage()); }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = metadata.title[lang];
    const tags = [
      ['meta[name="description"]', metadata.description[lang]],
      ['meta[property="og:title"]', metadata.title[lang]],
      ['meta[property="og:description"]', metadata.description[lang]],
    ] as const;
    for (const [selector, content] of tags) {
      document.querySelector(selector)?.setAttribute("content", content);
    }
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); saveLanguage(l); };
  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="grain">
        <Chrome />
        <Film />
      </div>
    </LangCtx.Provider>
  );
}
