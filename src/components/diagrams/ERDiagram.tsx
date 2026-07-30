import { useReveal } from '@/hooks/useReveal';

const entities = [
  { id: 'users', x: 30, y: 30, fields: ['id', 'email'] },
  { id: 'homes', x: 260, y: 30, fields: ['id', 'name'] },
  { id: 'rooms', x: 490, y: 30, fields: ['id', 'home_id'] },
  { id: 'user_home', x: 145, y: 160, fields: ['user_id', 'home_id'] },
  { id: 'devices', x: 375, y: 160, fields: ['id', 'room_id'] },
  { id: 'scenarios', x: 30, y: 285, fields: ['id', 'home_id'] },
  { id: 'scenario_device', x: 260, y: 285, fields: ['scenario_id', 'device_id'] },
];

const rels: [string, string, string][] = [
  ['users', 'user_home', '1—*'],
  ['homes', 'user_home', '1—*'],
  ['homes', 'rooms', '1—*'],
  ['rooms', 'devices', '1—*'],
  ['homes', 'scenarios', '1—*'],
  ['scenarios', 'scenario_device', '1—*'],
  ['devices', 'scenario_device', '1—*'],
];

function pos(id: string) {
  return entities.find(e => e.id === id)!;
}

export function ERDiagram() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="overflow-hidden">
      <svg viewBox="0 0 680 420" className="h-auto w-full" role="img" aria-label="Фрагмент ER-диаграммы Stets Home: реальные таблицы и связи">
        {rels.map(([a, b, card], i) => {
          const pa = pos(a);
          const pb = pos(b);
          const x1 = pa.x + 70, y1 = pa.y + 30;
          const x2 = pb.x + 70, y2 = pb.y + 30;
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return (
            <g key={i}>
              <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgb(var(--primary) / 0.5)"
                strokeWidth="1.5"
                className={`draw-line ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              />
              <text x={mx} y={my - 4} textAnchor="middle" className="mono fill-muted text-[9px]">{card}</text>
            </g>
          );
        })}
        {entities.map((e, i) => (
          <g key={e.id} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ${i * 100}ms` }}>
            <rect x={e.x} y={e.y} width="160" height={28 + e.fields.length * 16} rx="6"
              fill="rgb(var(--card))" stroke="rgb(var(--primary) / 0.5)" strokeWidth="1.5" />
            <rect x={e.x} y={e.y} width="160" height="24" rx="6"
              fill="rgb(var(--primary) / 0.15)" />
            <text x={e.x + 80} y={e.y + 16} textAnchor="middle" className="mono fill-primary text-[11px] font-bold">{e.id}</text>
            {e.fields.map((f, fi) => (
              <text key={f} x={e.x + 10} y={e.y + 40 + fi * 16} className="mono fill-muted text-[9px]">{f}</text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
