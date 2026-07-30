import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { skills, learningNow, type SkillItem } from '@/data/portfolio';

export function SkillsPage() {
  const [active, setActive] = useState<SkillItem | null>(null);

  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Навыки с <span className="gradient-text">доказательствами</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Каждый навык связан с реальным проектом и конкретным артефактом. Без процентов и шкал —
            только связь с работой. Наведите на навык, чтобы увидеть доказательство.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 50}>
              <button
                onClick={() => setActive(s)}
                className="card group h-full w-full rounded-xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
              >
                <h3 className="text-base font-semibold">{s.name}</h3>
                <p className="mt-1.5 text-xs text-muted">{s.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.projects.map(pr => (
                    <span key={pr.name} className="chip">{pr.name}</span>
                  ))}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Посмотреть доказательство <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 card rounded-2xl border-orange/30 p-6">
            <h2 className="text-sm font-semibold text-orange">Изучаю сейчас</h2>
            <p className="mt-2 text-xs text-muted">
              Эти навыки в процессе изучения и не подтверждены проектами.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {learningNow.map(l => (
                <span key={l} className="chip border-orange/40 text-orange">{l}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Modal */}
      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="card-solid relative w-full max-w-lg rounded-2xl p-6 shadow-card"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Закрыть"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-muted hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-2xl font-bold">{active.name}</h2>
            <p className="mt-2 text-sm text-muted">{active.description}</p>
            <div className="mt-5 space-y-3">
              {active.projects.map(pr => (
                <div key={pr.name} className="rounded-xl border border-border bg-bg-soft/50 p-4">
                  <div className="text-sm font-semibold">{pr.name}</div>
                  <div className="text-xs text-muted">Артефакт: {pr.artifact}</div>
                </div>
              ))}
            </div>
            <Link
              to={active.projects[0].name === 'Stets Home' ? '/projects/stets-home'
                : active.projects[0].name === 'Otium' ? '/projects/otium'
                : active.projects[0].name === 'Chatty 2.0' ? '/projects/chatty'
                : '/projects/vita'}
              className="btn-primary mt-5"
              onClick={() => setActive(null)}
            >
              Открыть проект <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
