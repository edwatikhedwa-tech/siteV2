import { useReveal } from '@/hooks/useReveal';

const actors = [
  { label: 'UI Otium', x: 40 },
  { label: 'Web Server', x: 230 },
  { label: 'Films Server', x: 440 },
  { label: 'Series Server', x: 640 },
];

const messages = [
  { from: 0, to: 1, label: 'GET /content/list', y: 70 },
  { from: 1, to: 2, label: 'фильтр / сортировка', y: 120 },
  { from: 1, to: 3, label: 'фильтр / сортировка', y: 170 },
  { from: 2, to: 1, label: 'список фильмов', y: 220 },
  { from: 3, to: 1, label: 'список сериалов', y: 270 },
  { from: 1, to: 0, label: 'список контента', y: 320 },
];

export function SequenceDiagram() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="overflow-hidden">
      <svg viewBox="0 0 800 370" className="h-auto w-full" role="img" aria-label="Sequence diagram: UI Otium и серверы контента">
        {actors.map((a, i) => (
          <g key={a.label} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.4s ${i * 80}ms` }}>
            <rect x={a.x} y={20} width="120" height="28" rx="4" fill="rgb(var(--primary) / 0.15)" stroke="rgb(var(--primary))" strokeWidth="1.5" />
            <text x={a.x + 60} y={38} textAnchor="middle" className="fill-primary text-[10px] font-semibold">{a.label}</text>
            <line x1={a.x + 60} y1={48} x2={a.x + 60} y2={320} stroke="rgb(var(--border-strong))" strokeWidth="1" strokeDasharray="4 4" />
          </g>
        ))}
        {messages.map((m, i) => {
          const xa = actors[m.from].x + 60;
          const xb = actors[m.to].x + 60;
          const dir = xb > xa ? 1 : -1;
          return (
            <g key={i} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.4s ${400 + i * 120}ms` }}>
              <line x1={xa} y1={m.y} x2={xb - dir * 4} y2={m.y} stroke="rgb(var(--accent))" strokeWidth="1.5" markerEnd="url(#seqArrow)" />
              <text x={(xa + xb) / 2} y={m.y - 4} textAnchor="middle" className="mono fill-muted text-[8px]">{m.label}</text>
            </g>
          );
        })}
        <defs>
          <marker id="seqArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgb(var(--accent))" />
          </marker>
        </defs>
      </svg>
    </div>
  );
}
