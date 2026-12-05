// Original abstract artwork: flowing "growth lines" that draw themselves in, like ink on film.
const paths = [
  "M-20 420 C 120 300, 220 460, 340 330 S 520 120, 640 210 S 760 380, 820 260",
  "M-20 460 C 140 360, 240 500, 360 380 S 540 180, 660 260 S 780 420, 820 330",
  "M 40 560 C 180 520, 200 300, 320 260 S 420 60, 560 80 S 700 40, 780 -20",
  "M 120 620 C 220 520, 330 560, 400 440 S 470 240, 610 300 S 760 520, 820 470",
  "M -20 200 C 100 160, 160 260, 260 230 S 380 120, 470 160",
];
export function Artwork({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 620" className={className} role="img" aria-label="Abstract flowing lines">
      <g className="animate-drift" fill="none" strokeLinecap="round">
        {paths.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="draw-line"
            stroke={i === 2 ? "var(--burgundy)" : i % 2 ? "var(--taupe)" : "var(--ink)"}
            strokeWidth={i === 2 ? 2.2 : 0.9}
            style={{ animationDelay: `${0.3 + i * 0.35}s` }} />
        ))}
        <circle cx="560" cy="80" r="5" fill="var(--burgundy)" className="animate-rise" style={{ animationDelay: "3s" }} />
        <circle cx="560" cy="80" r="22" stroke="var(--burgundy)" strokeWidth="0.6" className="animate-rise" style={{ animationDelay: "3.3s" }} />
      </g>
    </svg>
  );
}
