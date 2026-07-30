import { useState } from 'react';
import { solutionChains, type Artifact } from '@/data/portfolio';
import { FileText, Database, Workflow, Monitor, CheckSquare, Code, UserCircle } from 'lucide-react';

const typeMeta: Record<Artifact['type'], { icon: typeof FileText; color: string; label: string }> = {
  requirement: { icon: FileText, color: 'var(--primary)', label: 'Требование' },
  er: { icon: Database, color: 'var(--accent)', label: 'ER-модель' },
  dfd: { icon: Workflow, color: 'var(--orange)', label: 'DFD' },
  screen: { icon: Monitor, color: 'var(--primary)', label: 'Прототип' },
  test: { icon: CheckSquare, color: 'var(--accent)', label: 'Тест-кейс' },
  api: { icon: Code, color: 'var(--orange)', label: 'API' },
  usecase: { icon: UserCircle, color: 'var(--primary)', label: 'Use Case' },
};

export function SolutionMap() {
  const [active, setActive] = useState(0);
  const chain = solutionChains[active];

  return (
    <div className="card rounded-2xl p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {solutionChains.map((c, i) => (
          <button
            key={c.requirement}
            onClick={() => setActive(i)}
            className={`chip transition-all ${active === i ? 'chip-active' : 'hover:border-primary/40'}`}
          >
            {c.requirement}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
        <div className="flex-1 rounded-xl border border-border bg-bg-soft/50 p-5">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-primary">Требование</div>
          <p className="text-lg font-semibold">{chain.requirement}</p>
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <path d="M5 20 L35 20 M28 13 L35 20 L28 27" stroke="rgb(var(--primary))" strokeWidth="2" fill="none" className="dash-flow" />
          </svg>
        </div>

        <div className="grid flex-[2] grid-cols-1 gap-3 sm:grid-cols-2">
          {chain.artifacts.map((a, i) => {
            const meta = typeMeta[a.type];
            const Icon = meta.icon;
            return (
              <div
                key={i}
                className="group relative flex items-start gap-3 rounded-xl border border-border bg-bg-elev/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                style={{ animation: `pageIn 0.4s ${i * 100}ms both` }}
              >
                <span
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                  style={{ background: `rgb(${meta.color} / 0.15)`, color: `rgb(${meta.color})` }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-muted">{meta.label}</div>
                  <div className="text-sm font-semibold">{a.label}</div>
                  <div className="mt-0.5 text-xs text-muted">{a.detail}</div>
                </div>
                <span
                  className="absolute left-0 top-0 h-full w-0.5 rounded-l-xl transition-all group-hover:w-full group-hover:opacity-100"
                  style={{ background: `rgb(${meta.color} / 0.3)` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        Наведите на требование, чтобы увидеть связанные артефакты: сущности, потоки данных, экраны и тест-кейсы.
      </p>
    </div>
  );
}
