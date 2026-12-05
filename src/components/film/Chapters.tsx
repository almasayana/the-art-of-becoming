import { useState, type ReactNode } from "react";
import { chapters, graph, posters, ui } from "@/content/site";
import { useT } from "./lang";
import { Artwork } from "./Artwork";

export function Hero() {
  const t = useT();
  return (
    <section id="top" className="relative min-h-svh overflow-hidden bg-background pt-24">
      <div className="absolute inset-x-0 top-14 h-[6vh] bg-ink animate-iris" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[6vh] bg-ink animate-iris" aria-hidden />
      <Artwork className="pointer-events-none absolute right-[-10%] top-[10%] w-[110%] md:w-[70%] opacity-90" />
      <div className="relative z-10 flex min-h-[calc(100svh-6rem)] flex-col justify-end px-6 pb-[14vh] md:px-16">
        <p className="animate-rise text-[11px] uppercase tracking-[0.35em] text-muted-foreground" style={{ animationDelay: ".6s" }}>
          {t(ui.name)} · {t(ui.reel)}
        </p>
        <h1 className="mt-6 max-w-[12ch] text-[clamp(3.5rem,11vw,10.5rem)] leading-[0.88]">
          {t(ui.title).split(" ").map((w, i) => (
            <span key={i} className={`inline-block animate-rise mr-[0.22em] ${i === 1 ? "italic text-primary" : ""}`} style={{ animationDelay: `${1 + i * 0.25}s` }}>{w}</span>
          ))}
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:pl-[18%]">
          <p className="animate-rise font-serif text-2xl italic text-muted-foreground md:text-3xl" style={{ animationDelay: "2.2s" }}>{t(ui.subtitle)}</p>
          <a href="#opening" className="animate-rise group inline-flex items-center gap-4 self-start border-b border-foreground pb-2 text-xs uppercase tracking-[0.3em] hover:text-primary hover:border-primary" style={{ animationDelay: "2.6s" }}>
            {t(ui.begin)} <span className="transition-transform group-hover:translate-x-2">⟶</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Scene({ index, dark, children }: { index: number; dark?: boolean; children?: ReactNode }) {
  const t = useT();
  const c = chapters[index]!;
  const flip = index % 2 === 1;
  return (
    <section id={c.id} aria-labelledby={`${c.id}-h`} className={`relative scroll-mt-16 px-6 py-28 md:px-16 md:py-40 ${dark ? "bg-ink text-ivory" : ""}`}>
      <div className={`grid gap-10 md:grid-cols-12 ${flip ? "md:text-right" : ""}`}>
        <div className={`md:col-span-7 ${flip ? "md:col-start-6" : ""}`}>
          <p className={`text-[11px] uppercase tracking-[0.35em] ${dark ? "text-taupe" : "text-muted-foreground"}`}>
            {t(ui.chapter)} {c.no}
          </p>
          <h2 id={`${c.id}-h`} className="mt-4 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.92]">{t(c.title)}</h2>
          <p className={`mt-5 font-serif text-xl italic ${dark ? "text-taupe" : "text-primary"}`}>{t(c.logline)}</p>
        </div>
        <span aria-hidden className={`hidden md:block font-serif text-[14rem] leading-none opacity-[0.08] md:col-span-4 ${flip ? "md:col-start-1 md:row-start-1 text-left" : "md:col-start-9 text-right"}`}>{c.no}</span>
      </div>
      <div className="mt-16">{children ?? <Pending dark={dark ?? false} />}</div>
    </section>
  );
}

function Pending({ dark = false }: { dark?: boolean }) {
  const t = useT();
  return (
    <p className={`max-w-md border-l-2 border-primary pl-5 text-sm ${dark ? "text-taupe" : "text-muted-foreground"} md:ml-[33%]`}>
      {t(ui.pending)}
    </p>
  );
}

function KnowledgeGraph() {
  const t = useT();
  const [sel, setSel] = useState<string | null>(null);
  const linked = (id: string) => !sel || id === sel || graph.edges.some(([a, b]) => (a === sel && b === id) || (b === sel && a === id));
  const pos = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
  return (
    <figure>
      <div className="relative aspect-[4/3] md:aspect-[16/7] border-y border-border">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {graph.edges.map(([a, b]) => {
            const on = sel && (a === sel || b === sel);
            const A = pos[a], B = pos[b];
            if (!A || !B) return null;
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y}
              stroke={on ? "var(--burgundy)" : "var(--taupe)"} strokeWidth={on ? 0.5 : 0.2} vectorEffect="non-scaling-stroke"
              style={{ strokeWidth: on ? 2 : 0.8, transition: "stroke .4s" }} />;
          })}
        </svg>
        {graph.nodes.map((n) => (
          <button key={n.id} onClick={() => setSel(sel === n.id ? null : n.id)} aria-pressed={sel === n.id}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 bg-background px-2 py-1 font-serif text-lg md:text-2xl transition-opacity ${linked(n.id) ? "opacity-100" : "opacity-25"} ${sel === n.id ? "text-primary italic" : ""}`}>
            <span className={`block size-2 rounded-full ${sel === n.id ? "bg-primary" : "bg-foreground"}`} />
            {t(n.label)}
          </button>
        ))}
      </div>
      <figcaption className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">{t(ui.graphHint)}</figcaption>
    </figure>
  );
}

function Posters() {
  const t = useT();
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {posters.map((p, i) => (
        <article key={p.id} className={`group relative aspect-[2/3] overflow-hidden bg-ink text-ivory p-6 flex flex-col justify-between ${i === 1 ? "md:translate-y-16" : ""}`}>
          <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-taupe">
            <span>{t(ui.poster)}</span><span>{p.reel}</span>
          </div>
          <svg viewBox="0 0 100 100" className="absolute inset-0 m-auto w-3/4 opacity-40 transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-6" aria-hidden>
            <circle cx="50" cy="50" r={18 + i * 8} fill="none" stroke="var(--burgundy)" strokeWidth="0.6" />
            <path d={`M10 ${60 - i * 10} Q 50 ${10 + i * 20} 90 ${50 + i * 5}`} fill="none" stroke="var(--taupe)" strokeWidth="0.4" />
          </svg>
          <div className="relative">
            <h3 className="font-serif text-4xl italic">{t(ui.comingSoon)}</h3>
            <p className="mt-3 border-t border-taupe/30 pt-3 text-[10px] uppercase tracking-[0.3em] text-taupe">{t(ui.pending)}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Film() {
  const t = useT();
  return (
    <main>
      <Hero />
      <Scene index={0} />
      <Scene index={1} dark />
      <Scene index={2}><KnowledgeGraph /></Scene>
      <Scene index={3}><div className="pb-16"><Posters /></div></Scene>
      <Scene index={4} dark />
      <Scene index={5} />
      <Scene index={6} dark>
        <div className="md:ml-[33%] max-w-xl space-y-10">
          <Pending dark />
          <p className="text-sm text-taupe">{t(ui.privacy)}</p>
          <p className="font-serif text-5xl italic">{t(ui.fin)}</p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-taupe">© {new Date().getFullYear()} {t(ui.name)}</p>
        </div>
      </Scene>
    </main>
  );
}
