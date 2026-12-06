import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { chapters, graph, goals, GITHUB, interests, perspectives, portrait, projects, service, timeline, ui, type PerspectiveId } from "@/content/site";
import { useT } from "./lang";
import { Artwork } from "./Artwork";
import { Button } from "@/components/ui/button";

const kicker = "text-[11px] uppercase tracking-[0.35em]";

export function Hero() {
  const t = useT();
  return (
    <section id="top" className="relative min-h-svh overflow-hidden bg-background pt-24">
      <div className="absolute inset-x-0 top-14 h-[5vh] bg-ink animate-iris" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[5vh] bg-ink animate-iris" aria-hidden />
      <Artwork className="pointer-events-none absolute right-[-15%] top-[8%] w-[90%] opacity-40 md:right-[-4%] md:top-[6%] md:w-[48%] md:opacity-60" />
      <div className="relative z-10 grid min-h-[calc(100svh-6rem)] items-center gap-12 px-6 pb-[10vh] md:grid-cols-12 md:items-end md:px-16 lg:pr-28">
        <div className="md:col-span-7">
          <p className={`animate-rise ${kicker} text-muted-foreground`} style={{ animationDelay: ".6s" }}>{t(ui.name)} · {t(ui.reel)}</p>
          <h1 className="mt-6 max-w-[12ch] text-[clamp(3.25rem,9vw,9rem)] leading-[0.88]">
            {t(ui.title).split(" ").map((w, i) => (
              <span key={i} className={`inline-block animate-rise ${i === 1 ? "italic text-primary" : ""}`} style={{ animationDelay: `${1 + i * 0.25}s` }}>{w}{i < t(ui.title).split(" ").length - 1 ? "\u00a0" : ""}</span>
            ))}
          </h1>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="animate-rise font-serif text-2xl italic text-muted-foreground md:text-3xl" style={{ animationDelay: "2.2s" }}>{t(ui.subtitle)}</p>
            <a href="#opening" className="animate-rise group inline-flex items-center gap-4 self-start border-b border-foreground pb-2 text-xs uppercase tracking-[0.3em] hover:text-primary hover:border-primary" style={{ animationDelay: "2.6s" }}>
              {t(ui.begin)} <span aria-hidden className="transition-transform group-hover:translate-x-2">⟶</span>
            </a>
          </div>
        </div>
        <figure className="animate-rise w-[min(82vw,22rem)] justify-self-end md:col-span-4 md:col-start-9 md:w-full md:translate-y-10" style={{ animationDelay: "1.8s" }}>
          <div className="relative mr-3 mt-3">
            <div aria-hidden className="absolute -right-3 -top-3 size-full border border-primary" />
            <div className="relative aspect-[3/4] overflow-hidden bg-taupe">
              <img
                src={portrait.src}
                srcSet={portrait.srcSet}
                sizes="(min-width: 768px) 33vw, 82vw"
                width="960"
                height="960"
                alt={t(portrait.alt)}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover object-[40%_center]"
              />
            </div>
          </div>
          <figcaption className={`${kicker} mt-5 text-muted-foreground`}>{t(ui.name)}</figcaption>
        </figure>
      </div>
    </section>
  );
}

type Tone = "light" | "dark" | "wine" | "sand";
const tones: Record<Tone, string> = {
  light: "bg-background text-foreground",
  dark: "bg-ink text-ivory",
  wine: "bg-burgundy text-ivory",
  sand: "bg-taupe/35 text-foreground",
};
const onDark = (tone: Tone) => tone === "dark" || tone === "wine";

function Scene({ index, tone = "light", children }: { index: number; tone?: Tone; children: ReactNode }) {
  const t = useT();
  const c = chapters[index]!;
  const dk = onDark(tone);
  return (
    <section id={c.id} aria-labelledby={`${c.id}-h`} className={`relative scroll-mt-16 px-6 py-20 md:px-16 md:py-28 lg:pr-28 ${tones[tone]}`}>
      <div className="flex items-end justify-between gap-6 border-b border-current/15 pb-8">
        <div className="min-w-0">
          <p className={`${kicker} ${dk ? "text-ivory/75" : "text-muted-foreground"}`}>{t(ui.chapter)} {c.no}</p>
          <h2 id={`${c.id}-h`} className="mt-3 text-[clamp(2.5rem,6.5vw,6rem)] leading-[0.92]">{t(c.title)}</h2>
          <p className={`mt-4 font-serif text-xl italic ${dk ? "text-ivory/80" : "text-primary"}`}>{t(c.logline)}</p>
        </div>
        <span aria-hidden className="hidden shrink-0 font-serif text-[9rem] leading-none opacity-15 md:block">{c.no}</span>
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}

/* 01 — perspective switcher */
function PerspectiveArt({ mode }: { mode: PerspectiveId }) {
  const fade = (m: PerspectiveId) => ({ opacity: mode === m ? 1 : 0, transition: "opacity .8s ease" });
  return (
    <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
      <g style={fade("analyst")}>
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={30 + i * 24} y={160 - (i * 17 + (i % 2) * 22)} width="14" height={i * 17 + (i % 2) * 22} fill={i === 4 ? "var(--burgundy)" : "var(--ivory)"} opacity={i === 4 ? 1 : 0.7} />)}
        <path d="M30 120 L60 100 L90 108 L120 70 L150 50 L175 30" fill="none" stroke="var(--burgundy)" strokeWidth="1.5" className="animate-flow" />
      </g>
      <g style={fade("creative")} fill="none" stroke="var(--ivory)" strokeWidth="0.8">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M20 ${60 + i * 22} C 70 ${20 + i * 25}, 130 ${120 + i * 10}, 180 ${50 + i * 22}`} opacity={0.4 + i * 0.12} />)}
        <text x="100" y="105" textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="46" fill="var(--ivory)" stroke="none">Aa</text>
      </g>
      <g style={fade("explorer")} fill="none" stroke="var(--ink)" strokeWidth="0.9">
        {[70, 52, 34, 16].map((r) => <circle key={r} cx="100" cy="100" r={r} opacity={0.3 + (70 - r) / 100} />)}
        <path d="M100 20 L108 100 L100 180 L92 100 Z" fill="var(--burgundy)" stroke="none" />
        <circle cx="100" cy="100" r="4" fill="var(--ink)" />
      </g>
    </svg>
  );
}

function OpeningScene() {
  const t = useT();
  const [mode, setMode] = useState<PerspectiveId>("analyst");
  const p = perspectives.find((x) => x.id === mode);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panel = { analyst: "bg-ink text-ivory", creative: "bg-burgundy text-ivory", explorer: "bg-taupe text-ink" }[mode];
  if (!p) return null;
  return (
    <div className="grid gap-12 md:grid-cols-12">
      <p className="font-serif text-2xl leading-snug md:col-span-7 md:text-3xl">{t(ui.intro)}</p>
      <div className="md:col-span-5">
        <h3 className={`${kicker} text-muted-foreground`}>{t(ui.perspective)}</h3>
        <div role="radiogroup" aria-label={t(ui.perspective)} className="mt-4 grid grid-cols-3 border border-foreground">
          {perspectives.map((x, index) => (
            <Button variant="cinematic" size="cinematic" key={x.id} role="radio" aria-checked={mode === x.id} tabIndex={mode === x.id ? 0 : -1}
              ref={(el) => { radioRefs.current[index] = el; }} onClick={() => setMode(x.id)}
              onKeyDown={(event) => {
                const offset = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 0;
                if (!offset && event.key !== "Home" && event.key !== "End") return;
                event.preventDefault();
                const next = event.key === "Home" ? 0 : event.key === "End" ? perspectives.length - 1 : (index + offset + perspectives.length) % perspectives.length;
                const choice = perspectives[next];
                if (!choice) return;
                setMode(choice.id);
                radioRefs.current[next]?.focus();
              }}
              className={`px-2 py-3 font-serif text-base italic transition-colors md:text-lg ${mode === x.id ? "bg-foreground text-background" : "hover:bg-foreground/10"}`}>
              {t(x.title)}
            </Button>
          ))}
        </div>
        <div className={`relative mt-4 overflow-hidden transition-colors duration-700 ${panel}`}>
          <div className="grid grid-cols-[minmax(0,1fr)_40%] items-center gap-4 p-6">
            <p aria-live="polite" className="font-serif text-xl italic">{t(p.text)}</p>
            <div className="relative aspect-square">
              <div className="relative size-full"><PerspectiveArt mode={mode} /></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 02 — timeline */
function Origins() {
  const t = useT();
  return (
    <ol className="relative grid gap-0 md:grid-cols-3">
      {timeline.map((s, i) => (
        <li key={i} className="relative border-t border-ivory/30 py-8 md:pr-10">
          <span aria-hidden className={`absolute -top-[5px] left-0 size-2.5 ${i === 2 ? "bg-ivory" : "border border-ivory bg-ink"}`} />
          <p className={`${kicker} text-ivory/75`}>{t(s.label)}</p>
          <h3 className="mt-4 font-serif text-3xl md:text-4xl">{t(s.title)}</h3>
          <p className="mt-3 text-ivory/80">{t(s.place)}</p>
          <span aria-hidden className="mt-8 block font-serif text-7xl italic text-ivory/15">{["I", "II", "III"][i]}</span>
        </li>
      ))}
    </ol>
  );
}

/* 03 — knowledge graph */
function KnowledgeGraph() {
  const t = useT();
  const [sel, setSel] = useState<string>("algo");
  const pos = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
  const linked = (id: string) => id === sel || graph.edges.some(([a, b]) => (a === sel && b === id) || (b === sel && a === id));
  const cur = pos[sel]!;
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <figure className="lg:col-span-8">
        <div className="relative aspect-[4/5] sm:aspect-[16/10] border-y border-border">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            {graph.edges.map(([a, b]) => {
              const on = a === sel || b === sel;
              const A = pos[a]!, B = pos[b]!;
              return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} vectorEffect="non-scaling-stroke" className={on ? "animate-flow" : ""}
                stroke={on ? "var(--burgundy)" : "var(--taupe)"} style={{ strokeWidth: on ? 2 : 1, transition: "stroke .4s" }} />;
            })}
          </svg>
          {graph.nodes.map((n) => (
            <button key={n.id} onClick={() => setSel(n.id)} aria-pressed={sel === n.id}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              className={`absolute w-max max-w-[9rem] -translate-x-1/2 -translate-y-1/2 bg-background px-2 py-1 text-center font-serif text-sm leading-tight transition-opacity sm:max-w-[13rem] md:text-xl ${linked(n.id) ? "opacity-100" : "opacity-55"} ${sel === n.id ? "text-primary italic" : ""}`}>
              <span aria-hidden className={`mx-auto mb-1 block size-2.5 rounded-full ${sel === n.id ? "bg-primary" : "bg-foreground"}`} />
              {t(n.label)}
            </button>
          ))}
        </div>
        <figcaption className={`${kicker} mt-4 text-muted-foreground`}>{t(ui.graphHint)}</figcaption>
      </figure>
      <div aria-live="polite" className="border-l-2 border-primary pl-6 lg:col-span-4 lg:self-center">
        <h3 className="font-serif text-3xl">{t(cur.label)}</h3>
        <p className="mt-4 font-serif text-2xl italic text-primary">“{t(cur.quote)}”</p>
        <p className="mt-4 text-muted-foreground">{t(cur.desc)}</p>
      </div>
      <details className="lg:col-span-12">
        <summary className={`${kicker} cursor-pointer text-muted-foreground`}>{t(ui.graphList)}</summary>
        <dl className="mt-6 grid gap-6 md:grid-cols-2">
          {graph.nodes.map((n) => (
            <div key={n.id}><dt className="font-serif text-xl">{t(n.label)} — <em>“{t(n.quote)}”</em></dt><dd className="mt-1 text-muted-foreground">{t(n.desc)}</dd></div>
          ))}
        </dl>
      </details>
    </div>
  );
}

/* 04 — posters */
function PosterArt({ id }: { id: string }) {
  if (id === "libroshare")
    return (
      <svg viewBox="0 0 200 200" className="size-full" aria-hidden style={{ perspective: "600px" }}>
        <path d="M100 150 L40 140 L40 60 L100 70 Z" fill="none" stroke="var(--ivory)" strokeWidth="0.8" />
        <path d="M100 150 L160 140 L160 60 L100 70 Z" fill="none" stroke="var(--ivory)" strokeWidth="0.8" />
        {[0, 1, 2].map((i) => (
          <g key={i} style={{ transformOrigin: "100px 110px", transformBox: "view-box", animationDelay: `${i * 0.6}s` }} className="animate-page">
            <path d="M100 150 L155 141 L155 62 L100 70 Z" fill="var(--burgundy)" fillOpacity={0.25 + i * 0.2} stroke="var(--ivory)" strokeWidth="0.5" />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => <line key={i} x1="48" x2="92" y1={82 + i * 12} y2={84 + i * 12} stroke="var(--ivory)" strokeWidth="0.4" opacity=".6" />)}
        <path d="M40 175 C 80 160, 120 190, 160 172" fill="none" stroke="var(--burgundy)" strokeWidth="1.2" className="animate-flow" />
      </svg>
    );
  const nodes = [[100, 40], [45, 95], [155, 95], [70, 160], [130, 160], [100, 105]] as const;
  const links: [number, number][] = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [0, 1], [0, 2], [1, 3], [2, 4], [3, 4]];
  return (
    <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
      {links.map(([a, b], i) => <line key={i} x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} stroke="var(--ink)" strokeWidth="0.7" className="animate-flow" style={{ animationDelay: `${i * 0.15}s` }} />)}
      {nodes.map(([x, y], i) => <rect key={i} x={x - 9} y={y - 7} width="18" height="14" fill={i === 5 ? "var(--burgundy)" : "var(--ivory)"} stroke="var(--ink)" strokeWidth="0.8" className={i === 5 ? "" : "animate-pulse-node"} style={{ animationDelay: `${i * 0.4}s` }} />)}
    </svg>
  );
}

function Posters() {
  const t = useT();
  const [open, setOpen] = useState<string | null>(null);
  const tilt = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -8}deg`);
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
  };
  const reset = (e: PointerEvent<HTMLButtonElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return (
    <>
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        {projects.map((p, i) => {
          const dark = i === 0;
          return (
            <button key={p.id} onClick={() => setOpen(p.id)} onPointerMove={tilt} onPointerLeave={reset}
              aria-label={`${t(ui.openProject)}: ${t(p.name)}`}
              style={{ transform: "perspective(900px) rotateX(var(--rx,0)) rotateY(var(--ry,0))" }}
              className={`group relative flex aspect-[2/3] flex-col justify-between p-6 text-left transition-transform duration-300 ease-out md:p-8 ${dark ? "bg-ink text-ivory" : "bg-ivory text-ink border border-ink md:translate-y-16"}`}>
              <div className={`flex justify-between ${kicker} ${dark ? "text-ivory/75" : "text-ink/70"}`}><span>{t(ui.poster)}</span><span>{t(p.reel)}</span></div>
              <div className="absolute inset-x-6 top-[16%] bottom-[34%] transition-transform duration-700 group-hover:scale-105"><PosterArt id={p.id} /></div>
              <div className="relative">
                <h3 className="font-serif text-5xl md:text-6xl">{t(p.name)}</h3>
                <p className={`mt-3 font-serif text-lg italic ${dark ? "text-ivory/80" : "text-primary"}`}>{t(p.tagline)}</p>
                <p className={`mt-5 border-t pt-3 ${kicker} ${dark ? "border-ivory/30 text-ivory/75" : "border-ink/30 text-ink/70"}`}>{t(ui.openProject)} ⟶</p>
              </div>
            </button>
          );
        })}
      </div>
      <ProjectView id={open} onClose={() => setOpen(null)} />
    </>
  );
}

function ProjectView({ id, onClose }: { id: string | null; onClose: () => void }) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  const p = projects.find((x) => x.id === id);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
  }, [p]);
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="reel-title" className="reel m-auto max-h-[92svh] w-[min(64rem,94vw)] overflow-y-auto bg-ink p-0 text-ivory">
      {p && (
        <div className="grid md:grid-cols-[40%_minmax(0,1fr)]">
          <div className={`relative aspect-square md:aspect-auto ${p.id === "libroshare" ? "bg-burgundy/40" : "bg-ivory"}`}><div className="absolute inset-6"><PosterArt id={p.id} /></div></div>
          <div className="p-6 md:p-10">
            <div className="flex items-start justify-between gap-4">
              <p className={`${kicker} text-ivory/75`}>{t(p.reel)}</p>
              <button onClick={onClose} className={`${kicker} text-ivory/80 hover:text-ivory`}>{t(ui.close)} ✕</button>
            </div>
            <h3 id="reel-title" className="mt-4 font-serif text-5xl">{t(p.name)}</h3>
            <p className="mt-2 font-serif text-xl italic text-ivory/80">{t(p.tagline)}</p>
            <h4 className={`${kicker} mt-8 text-ivory/75`}>{t(ui.synopsis)}</h4>
            <p className="mt-3 leading-relaxed text-ivory/90">{t(p.synopsis)}</p>
            <h4 className={`${kicker} mt-8 text-ivory/75`}>{t(ui.behind)}</h4>
            <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 text-ivory/90">
              <dt className="text-ivory/70">{t(ui.type)}</dt><dd>{t(p.type)}</dd>
              {p.role && <><dt className="text-ivory/70">{t(ui.role)}</dt><dd>{t(p.role)}</dd></>}
              {p.tech.length > 0 && <><dt className="text-ivory/70">{t(ui.tech)}</dt><dd>{p.tech.join(" · ")}</dd></>}
            </dl>
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 bg-ivory px-5 py-3 text-xs uppercase tracking-[0.3em] text-ink hover:bg-taupe">
              {t(ui.github)} <span aria-hidden>↗</span><span className="sr-only">{t(ui.newTab)}</span>
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* 05 — filmstrip */
function InterestArt({ id, active }: { id: string; active: boolean }) {
  const line = "var(--ivory)";
  const accent = active ? "var(--taupe)" : "var(--burgundy)";
  const draw = active ? "draw-line" : "";
  const flow = active ? "animate-flow" : "";
  const drift = active ? "animate-drift" : "";
  return (
    <svg viewBox="0 0 200 160" className="size-full" aria-hidden>
      {id === "creativity" && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 115 C42 76, 66 146, 96 105 S150 77, 187 116" stroke={line} strokeWidth="1.4" pathLength="1" className={draw} />
          <path d="M9 130 C48 98, 58 154, 105 124 S151 101, 190 136" stroke={accent} strokeWidth="2" pathLength="1" className={draw} style={{ animationDelay: ".2s" }} />
          <path d="M26 143 C51 115, 86 156, 116 133 S163 121, 177 147" stroke={line} strokeWidth="0.7" className={flow} />
          <g className={drift}>
            <g transform="rotate(-28 135 52)">
              <path d="M77 48 L158 48 L176 56 L158 64 L77 64 Z" stroke={line} strokeWidth="1.2" pathLength="1" className={draw} />
              <path d="M158 48 L176 56 L158 64" fill={accent} stroke={line} strokeWidth="1" />
              <path d="M89 48 L89 64 M98 48 L98 64" stroke={line} strokeWidth="0.7" />
            </g>
          </g>
          <path d="M20 88 C45 60, 60 86, 80 62" stroke={accent} strokeWidth="1.2" pathLength="1" className={draw} style={{ animationDelay: ".4s" }} />
        </g>
      )}
      {id === "literature" && (
        <g fill="none" stroke={line} strokeLinejoin="round">
          <path d="M100 137 L29 122 L29 37 L100 51 Z M100 137 L171 122 L171 37 L100 51 Z" strokeWidth="1.2" pathLength="1" className={draw} />
          <path d="M100 51 L100 137" stroke={accent} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M40 ${59 + i * 14} L87 ${68 + i * 14}`} strokeWidth="0.6" opacity=".65" />)}
          <g className={active ? "animate-page" : ""} style={{ transformOrigin: "100px 90px", transformBox: "view-box" }}>
            <path d="M100 132 L158 120 L158 47 L100 57 Z" fill={accent} fillOpacity=".22" strokeWidth="0.9" />
            <path d="M111 68 L147 61 M111 82 L147 75 M111 96 L141 90" strokeWidth="0.6" opacity=".75" />
          </g>
          <path d="M22 145 Q100 158 178 145" stroke={accent} strokeWidth="1" className={flow} />
        </g>
      )}
      {id === "languages" && (
        <g>
          <ellipse cx="100" cy="80" rx="82" ry="61" fill="none" stroke={line} strokeWidth="0.8" pathLength="1" className={draw} />
          <ellipse cx="100" cy="80" rx="62" ry="43" fill="none" stroke={accent} strokeWidth="0.8" strokeDasharray="2 5" className={flow} />
          <g className={drift} fontFamily="var(--font-serif)">
            <text x="42" y="77" fontSize="55" fill={line}>A</text>
            <text x="105" y="70" fontSize="45" fill={accent}>Я</text>
            <text x="79" y="123" fontSize="49" fontStyle="italic" fill={line}>Ә</text>
            <text x="137" y="119" fontSize="24" fontStyle="italic" fill={line} opacity=".75">a</text>
          </g>
        </g>
      )}
      {id === "movement" && (
        <g fill="none" strokeLinecap="round">
          <path d="M8 103 C39 30, 65 146, 101 79 S153 27, 192 83" stroke={line} strokeWidth="1.3" pathLength="1" className={draw} />
          <path d="M12 124 C50 82, 70 139, 104 111 S155 65, 188 112" stroke={accent} strokeWidth="2" className={flow} />
          <path d="M28 55 C65 10, 120 21, 151 54 C177 82, 153 130, 107 141" stroke={line} strokeWidth="0.7" opacity=".7" pathLength="1" className={draw} style={{ animationDelay: ".25s" }} />
          <circle cx="103" cy="80" r="10" stroke={line} strokeWidth="1" />
          <circle cx="103" cy="80" r="3.5" fill={accent} stroke="none" className={active ? "animate-pulse-node" : ""} />
          <path d="M42 150 L158 150" stroke={line} strokeWidth="0.6" opacity=".6" />
        </g>
      )}
    </svg>
  );
}

function Beyond() {
  const t = useT();
  const [sel, setSel] = useState<string>(interests[0].id);
  const cur = interests.find((x) => x.id === sel)!;
  const selectedIndex = interests.findIndex((x) => x.id === sel);
  return (
    <div>
      <div role="group" aria-label={t(ui.frames)} className="flex gap-2 overflow-x-auto border-y-[10px] border-dashed border-ivory/25 bg-ink p-3 [scrollbar-width:none] md:gap-3 md:p-4">
        {interests.map((f, i) => {
          const active = sel === f.id;
          return (
            <button key={f.id} id={`interest-${f.id}`} onClick={() => setSel(f.id)} aria-pressed={active} aria-controls="interest-panel"
              className={`group relative flex aspect-[4/5] min-w-[15rem] flex-1 flex-col overflow-hidden border p-4 text-left text-ivory transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory sm:min-w-[16rem] ${active ? "border-burgundy bg-burgundy" : "border-ivory/20 bg-ink hover:bg-ivory/10"}`}>
              <span className={`relative z-10 flex justify-between ${kicker} text-ivory/75`}><span>{t(ui.chapter)} 05</span><span>{String(i + 1).padStart(2, "0")}</span></span>
              <span className="relative mt-5 block flex-1 transition-transform duration-700 group-hover:scale-[1.04]" aria-hidden>
                <InterestArt id={f.id} active={active} />
              </span>
              <span className="relative z-10 mt-4 block min-h-[2.4em] border-t border-ivory/30 pt-3 font-serif text-2xl italic leading-tight md:text-3xl">{t(f.title)}</span>
            </button>
          );
        })}
      </div>
      <div id="interest-panel" role="region" aria-live="polite" aria-labelledby={`interest-${cur.id}`} className="grid border-x border-b border-ink bg-ink md:grid-cols-[minmax(18rem,42%)_minmax(0,1fr)]">
        <div className="relative min-h-[19rem] overflow-hidden bg-burgundy p-8 text-ivory md:min-h-[25rem] md:p-12">
          <span aria-hidden className="absolute -bottom-8 -right-2 font-serif text-[12rem] italic leading-none text-ivory/10">{String(selectedIndex + 1).padStart(2, "0")}</span>
          <div key={sel} className="animate-rise relative mx-auto aspect-[5/4] max-w-md"><InterestArt id={sel} active /></div>
        </div>
        <div key={sel} className="animate-rise flex flex-col justify-center bg-background p-6 text-foreground md:p-12">
          <p className={`${kicker} text-primary`}>{t(ui.frames)} · {String(selectedIndex + 1).padStart(2, "0")} / {String(interests.length).padStart(2, "0")}</p>
          <h3 className="mt-5 font-serif text-4xl md:text-5xl">{t(cur.title)}</h3>
          <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted-foreground">{t(cur.text)}</p>
        </div>
      </div>
      <h3 className={`${kicker} mt-16 text-muted-foreground`}>{t(ui.behind)}</h3>
      <div className="mt-6 grid gap-10 md:grid-cols-2">
        {service.map((s, i) => (
          <article key={i} className="border-t-2 border-primary pt-5">
            <h4 className="font-serif text-2xl md:text-3xl">{t(s.title)}</h4>
            <p className="mt-3 text-muted-foreground">{t(s.text)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

/* 06 — envelopes */
function Envelopes() {
  const t = useT();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ul className="grid gap-8 md:grid-cols-3">
      {goals.map((g) => {
        const o = !!open[g.id];
        return (
          <li key={g.id}>
            <button onClick={() => setOpen((s) => ({ ...s, [g.id]: !o }))} aria-expanded={o} aria-controls={`goal-${g.id}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden border border-ivory/40 bg-ink text-left text-ivory" style={{ perspective: "800px" }}>
              <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 origin-top bg-burgundy transition-transform duration-700 [clip-path:polygon(0_0,100%_0,50%_100%)]"
                style={{ transform: o ? "rotateX(180deg)" : "none" }} />
              <span aria-hidden className={`absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ivory font-serif text-lg italic text-burgundy transition-all duration-500 ${o ? "scale-0 opacity-0" : "group-hover:scale-110"}`}>A</span>
              <span className="absolute inset-x-5 bottom-4">
                <span className={`${kicker} block text-ivory/75`}>{o ? t(ui.aspiration) : t(ui.sealed)}</span>
                <span className="mt-1 block font-serif text-2xl md:text-3xl">{t(g.title)}</span>
                {!o && <span className="mt-1 block text-xs text-ivory/70">{t(ui.openSeal)}</span>}
              </span>
            </button>
            <div id={`goal-${g.id}`} className={`grid transition-all duration-700 ${o ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="overflow-hidden pt-4 font-serif text-xl italic text-ivory/90">{t(g.text)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function Film() {
  const t = useT();
  return (
    <main>
      <Hero />
      <Scene index={0}><OpeningScene /></Scene>
      <Scene index={1} tone="dark"><Origins /></Scene>
      <Scene index={2}><KnowledgeGraph /></Scene>
      <Scene index={3} tone="sand"><div className="md:pb-16"><Posters /></div></Scene>
      <Scene index={4}><Beyond /></Scene>
      <Scene index={5} tone="dark"><Envelopes /></Scene>
      <Scene index={6} tone="wine">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className={`${kicker} text-ivory/75`}>{t(ui.githubProfile)}</p>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block border-b border-ivory font-serif text-3xl hover:text-taupe md:text-4xl">
              github.com/almasayana <span aria-hidden>↗</span><span className="sr-only">{t(ui.newTab)}</span>
            </a>
            <p className="mt-16 font-serif text-6xl italic md:text-7xl">{t(ui.fin)}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h3 className={`${kicker} text-ivory/75`}>{t(ui.privacyTitle)}</h3>
            <p className="mt-3 leading-relaxed text-ivory/90">{t(ui.privacy)}</p>
            <p className={`${kicker} mt-12 text-ivory/75`}>© {new Date().getFullYear()} {t(ui.name)}</p>
          </div>
        </div>
      </Scene>
    </main>
  );
}
