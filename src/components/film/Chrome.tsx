import { useEffect, useMemo, useRef, useState } from "react";
import { chapters, LANGS, languageNames, ui } from "@/content/site";
import { useLang, useT } from "./lang";
import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";

export function useActiveChapter() {
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)));
      let cur = "";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = c.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { active, progress };
}

export function Chrome() {
  const t = useT();
  const { lang, setLang } = useLang();
  const { active, progress } = useActiveChapter();
  const [open, setOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const changeOpen = (next: boolean) => {
    if (next && document.activeElement instanceof HTMLElement) returnFocus.current = document.activeElement;
    setOpen(next);
  };
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!open && document.activeElement instanceof HTMLElement) returnFocus.current = document.activeElement;
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open]);
  const cur = chapters.find((c) => c.id === active);

  return (
    <Dialog.Root open={open} onOpenChange={changeOpen}>
      <header className="fixed inset-x-0 top-0 z-40 bg-background/90 border-b border-border">
        <div className="h-px bg-primary origin-left" style={{ transform: `scaleX(${progress})` }} aria-hidden />
        <nav aria-label={t(ui.mainNav)} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 md:px-10">
          <a href="#top" className="min-w-0 truncate font-serif text-xl italic">{t(ui.name)}</a>
          <div className="flex items-center gap-3 md:gap-6 text-[11px] uppercase tracking-[0.25em]">
            <span className="hidden md:inline text-muted-foreground" aria-live="polite">
              {cur ? `${cur.no} — ${t(cur.title)}` : t(ui.reel)}
            </span>
            <div role="group" aria-label={t(ui.language)} className="flex">
              {LANGS.map((l) => (
                <Button variant="cinematic" size="cinematic" key={l} onClick={() => setLang(l)} aria-pressed={lang === l} aria-label={t(languageNames[l])}
                  className={`px-1.5 py-1 transition-colors ${lang === l ? "text-primary underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}`}>
                  {l.toUpperCase()}
                </Button>
              ))}
            </div>
            <Dialog.Trigger asChild><Button variant="cinematic" size="cinematic" className="border border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors">
              {t(ui.index)}
            </Button></Dialog.Trigger>
          </div>
        </nav>
      </header>

      {/* Side chapter rail: progress indicator */}
      <ol aria-label={t(ui.progressNav)} className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 bg-background/85 px-2 py-3 text-foreground lg:flex">
        {chapters.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? "step" : undefined} className="group flex items-center justify-end gap-3">
              <span className={`text-[10px] tracking-[0.2em] uppercase transition-opacity ${active === c.id ? "text-primary sr-only" : "sr-only"}`}>{t(c.title)}</span>
              <span className={`block h-px transition-all ${active === c.id ? "w-10 bg-primary" : "w-4 bg-foreground/40"}`} />
              <span className="font-serif text-sm w-5">{c.no}</span>
            </a>
          </li>
        ))}
      </ol>

      <ChapterIndex onClose={() => setOpen(false)} restoreFocus={() => returnFocus.current?.focus({ preventScroll: true })} />
    </Dialog.Root>
  );
}

function ChapterIndex({ onClose, restoreFocus }: { onClose: () => void; restoreFocus: () => void }) {
  const t = useT();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return chapters;
    return chapters.filter((c) =>
      [c.no, c.keywords, ...Object.values(c.title), ...Object.values(c.logline)].join(" ").toLowerCase().includes(s));
  }, [q]);

  return (
    <Dialog.Portal>
    <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 bg-ink text-ivory overflow-y-auto"
      onOpenAutoFocus={(event) => { event.preventDefault(); setQ(""); input.current?.focus(); }}
      onCloseAutoFocus={(event) => { event.preventDefault(); restoreFocus(); }}>
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-16">
        <div className="flex items-start justify-between gap-6">
          <Dialog.Title asChild><p className="text-[11px] uppercase tracking-[0.3em] text-ivory/75">{t(ui.index)}</p></Dialog.Title>
          <Dialog.Close asChild><Button variant="cinematic" size="cinematic" className="text-[11px] uppercase tracking-[0.3em] text-ivory/80 hover:text-ivory">{t(ui.close)} <span aria-hidden>✕</span></Button></Dialog.Close>
        </div>
        <label className="mt-10 block">
          <span className="sr-only">{t(ui.search)}</span>
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(ui.search)}
            className="w-full bg-transparent border-b border-taupe/50 pb-3 font-serif text-3xl md:text-5xl italic text-ivory placeholder:text-ivory/60 outline-hidden focus:border-ivory" />
        </label>
        <ul className="mt-10">
          {list.map((c) => (
            <li key={c.id} className="border-b border-taupe/20">
              <a href={`#${c.id}`} onClick={onClose} className="group grid grid-cols-[3rem_minmax(0,1fr)] md:grid-cols-[5rem_minmax(0,1fr)_auto] items-baseline gap-4 py-5">
                <span className="font-serif text-ivory/70">{c.no}</span>
                <span className="font-serif text-3xl md:text-5xl transition-transform group-hover:translate-x-3 group-focus-visible:translate-x-3">{t(c.title)}</span>
                <span className="hidden md:block text-sm text-ivory/75">{t(c.logline)}</span>
              </a>
            </li>
          ))}
          {list.length === 0 && <li className="py-8 text-ivory/75">{t(ui.noResults)}</li>}
        </ul>
      </div>
    </Dialog.Content>
    </Dialog.Portal>
  );
}
