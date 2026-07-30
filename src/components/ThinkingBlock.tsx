import { useState } from 'react';
import { thinkingSteps } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';
import { ChevronRight, Lightbulb } from 'lucide-react';

export function ThinkingBlock({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const step = thinkingSteps[active];

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {thinkingSteps.map((s, i) => (
          <button
            key={s.step}
            onClick={() => setActive(i)}
            className={`group flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-all duration-300 ${
              active === i
                ? 'border-primary bg-primary/10 text-primary shadow-glow'
                : 'border-border text-muted hover:border-primary/40 hover:text-ink'
            }`}
          >
            <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${active === i ? 'bg-primary text-white' : 'bg-bg-soft'}`}>
              {s.step}
            </span>
            <span className="hidden sm:inline">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="card rounded-2xl p-6">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white">{step.step}</span>
            Этап {step.step} из {thinkingSteps.length}
          </div>
          <h3 className="text-2xl font-bold">{step.title}</h3>
          <p className="mt-3 text-muted">{step.description}</p>
          {!compact && (
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setActive(a => Math.max(0, a - 1))}
                disabled={active === 0}
                className="rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition hover:text-primary disabled:opacity-40"
              >
                Назад
              </button>
              <button
                onClick={() => setActive(a => Math.min(thinkingSteps.length - 1, a + 1))}
                disabled={active === thinkingSteps.length - 1}
                className="flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm text-muted transition hover:text-primary disabled:opacity-40"
              >
                Далее <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </Reveal>

        <div className="grid gap-3">
          {step.examples.map((ex, i) => (
            <Reveal key={ex.label + i} delay={i * 80}>
              <div className="card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
                <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-accent">{ex.label}</div>
                <p className="text-sm">{ex.content}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={120}>
        <div className="mt-6 card rounded-2xl border-orange/30 p-6">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange">
            <Lightbulb className="h-4 w-4" /> Что я улучшил бы сейчас
          </div>
          <p className="text-sm text-muted">
            Я замечаю ошибки в собственных первых версиях: роль в User вместо Membership, отсутствие fallback
            в API, разрыв между DFD и требованиями. Это показывает способность критически оценивать свои
            решения и развивать их — важнее, чем выдавать учебные проекты за готовые продукты.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
