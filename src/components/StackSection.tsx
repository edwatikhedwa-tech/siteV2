import { Wrench } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLang } from '@/context/useLang';

const groups = [
  {
    title: { ru: 'Требования и документация', en: 'Requirements & docs' },
    items: ['Confluence', 'Jira', 'Notion', 'Markdown', 'Google Docs'],
  },
  {
    title: { ru: 'Моделирование', en: 'Modelling' },
    items: ['BPMN 2.0', 'UML', 'Camunda Modeler', 'draw.io', 'PlantUML', 'ER / DFD'],
  },
  {
    title: { ru: 'Данные и API', en: 'Data & API' },
    items: ['SQL', 'PostgreSQL', 'Postman', 'REST', 'OpenAPI', 'JSON Schema', 'SoapUI'],
  },
  {
    title: { ru: 'Интерфейсы и проверка', en: 'Interfaces & verification' },
    items: ['Figma', 'Miro', 'Test cases', 'Traceability matrix', 'DevTools'],
  },
];

const ticker = groups.flatMap(g => g.items);

export function StackSection() {
  const { t, pick } = useLang();

  return (
    <section id="stack" className="py-20">
      <div className="container-page">
        <Reveal>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-orange">
            <Wrench className="h-4 w-4" /> {t('stack.eyebrow')}
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('stack.title')}</h2>
          <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">{t('stack.lead')}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g, i) => (
            <Reveal key={g.title.en} delay={i * 90}>
              <div className="glass-panel ring-hover h-full rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-primary">{pick(g.title)}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {g.items.map(item => (
                    <span key={item} className="chip !py-1 !text-[11px]">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* infinite ticker */}
      <Reveal delay={200}>
        <div
          className="marquee-mask relative mt-10 overflow-hidden py-4"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          }}
          aria-hidden="true"
        >
          <div className="marquee-track gap-3">
            {[...ticker, ...ticker].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="mono shrink-0 rounded-full border border-strong px-4 py-1.5 text-xs text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
