import { useReveal } from '@/hooks/useReveal';

type DiagramVariant = 'stets' | 'vita';
type DiagramNode = { id: string; label: string; x: number; y: number; type: 'ext' | 'proc' | 'store' };

const diagrams: Record<DiagramVariant, { aria: string; nodes: DiagramNode[]; flows: [string, string, string][] }> = {
  stets: {
    aria: 'DFD: потоки данных приложения умного дома',
    nodes: [
      { id: 'user', label: 'Пользователь', x: 40, y: 160, type: 'ext' },
      { id: 'app', label: 'Приложение', x: 260, y: 160, type: 'proc' },
      { id: 'device', label: 'Устройство', x: 480, y: 80, type: 'ext' },
      { id: 'scenario', label: 'Сценарии', x: 480, y: 240, type: 'store' },
      { id: 'stats', label: 'Статистика', x: 660, y: 160, type: 'store' },
    ],
    flows: [
      ['user', 'app', 'команда'],
      ['app', 'device', 'управление'],
      ['device', 'app', 'статус'],
      ['app', 'scenario', 'чтение/запись'],
      ['app', 'stats', 'данные'],
    ],
  },
  vita: {
    aria: 'DFD: обследование и медикаментозное лечение в приложении Вита',
    nodes: [
      { id: 'patient', label: 'Пациент', x: 40, y: 160, type: 'ext' },
      { id: 'app', label: 'Приложение', x: 260, y: 160, type: 'proc' },
      { id: 'exam', label: 'Обследование', x: 480, y: 80, type: 'proc' },
      { id: 'treatment', label: 'Медикаментозное лечение', x: 440, y: 240, type: 'proc' },
      { id: 'results', label: 'Результаты', x: 660, y: 160, type: 'store' },
    ],
    flows: [
      ['patient', 'app', 'данные'],
      ['app', 'exam', 'обследование'],
      ['app', 'treatment', 'лечение'],
      ['exam', 'results', 'результаты'],
      ['treatment', 'results', 'схема лечения'],
    ],
  },
};

export function DFDDiagram({ variant = 'stets' }: { variant?: DiagramVariant }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const diagram = diagrams[variant];
  const nodes = diagram.nodes;
  const n = (id: string) => nodes.find(x => x.id === id)!;
  return (
    <div ref={ref} className="overflow-hidden">
      <svg viewBox="0 0 800 320" className="h-auto w-full" role="img" aria-label={diagram.aria}>
        {diagram.flows.map(([a, b, label], i) => {
          const pa = n(a), pb = n(b);
          return (
            <g key={i}>
              <line x1={pa.x + 60} y1={pa.y + 20} x2={pb.x} y2={pb.y + 20}
                stroke="rgb(var(--accent) / 0.5)" strokeWidth="1.5" markerEnd="url(#arrow)"
                className={`draw-line ${visible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${i * 140}ms` }} />
              <text x={(pa.x + pb.x) / 2 + 10} y={(pa.y + pb.y) / 2 + 14} className="mono fill-muted text-[9px]">{label}</text>
            </g>
          );
        })}
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgb(var(--accent) / 0.6)" />
          </marker>
        </defs>
        {diagram.nodes.map((node, i) => (
          <g key={node.id} style={{ opacity: visible ? 1 : 0, transition: `opacity 0.5s ${i * 100}ms` }}>
            {node.type === 'ext' && (
              <rect x={node.x} y={node.y} width="120" height="40" rx="4"
                fill="rgb(var(--bg-soft))" stroke="rgb(var(--border-strong))" strokeWidth="1.5" />
            )}
            {node.type === 'proc' && (
              <circle cx={node.x + 60} cy={node.y + 20} r="40"
                fill="rgb(var(--primary) / 0.12)" stroke="rgb(var(--primary))" strokeWidth="2" />
            )}
            {node.type === 'store' && (
              <g>
                <line x1={node.x} y1={node.y} x2={node.x} y2={node.y + 40} stroke="rgb(var(--orange))" strokeWidth="2" />
                <rect x={node.x} y={node.y} width="120" height="40"
                  fill="rgb(var(--orange) / 0.1)" stroke="rgb(var(--orange))" strokeWidth="1.5" />
                <line x1={node.x + 120} y1={node.y} x2={node.x + 120} y2={node.y + 40} stroke="rgb(var(--orange))" strokeWidth="2" />
              </g>
            )}
            <text x={node.x + 60} y={node.y + 24} textAnchor="middle" className="fill-ink text-[10px] font-semibold">{node.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
