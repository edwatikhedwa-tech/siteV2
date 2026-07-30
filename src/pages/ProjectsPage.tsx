import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { projects } from '@/data/portfolio';

const filters = [
  'Requirements', 'Data Modeling', 'DFD', 'REST API',
  'Prototype', 'Testing', 'Individual', 'Team',
];

export function ProjectsPage() {
  const [active, setActive] = useState<string[]>([]);

  const toggle = (f: string) =>
    setActive(a => (a.includes(f) ? a.filter(x => x !== f) : [...a, f]));

  const filtered = projects.filter(p =>
    active.length === 0 || active.every(f =>
      p.tags.includes(f) || (f === 'Individual' && p.type === 'individual') || (f === 'Team' && p.type === 'team')
    )
  );

  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Проекты</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Учебные и дипломные проекты. Каждый — с реальными артефактами и честным описанием процесса.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-wrap gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => toggle(f)}
                className={`chip transition-all ${active.includes(f) ? 'chip-active' : 'hover:border-primary/40'}`}
              >
                {f}
              </button>
            ))}
            {active.length > 0 && (
              <button onClick={() => setActive([])} className="chip text-error hover:border-error/40">
                Сбросить
              </button>
            )}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <TiltCard className="card group h-full rounded-2xl p-6">
                <span className="chip chip-active">{p.status}</span>
                <h2 className="mt-3 text-2xl font-bold">{p.name}</h2>
                <p className="text-sm text-muted">{p.tagline}</p>
                <p className="mt-4 text-sm text-muted">{p.description}</p>
                <p className="mt-4 rounded-lg border-l-4 border-accent/50 bg-bg-soft/50 p-3 text-sm font-medium">
                  {p.mainThought}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map(t => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-muted">{p.type === 'team' ? 'Командный' : 'Индивидуальный'} · {p.role}</span>
                  <Link to={`/projects/${p.slug}`} className="btn-ghost !px-4 !py-2 !text-xs">
                    Открыть кейс <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">Нет проектов по выбранным фильтрам.</p>
        )}
      </div>
    </div>
  );
}
