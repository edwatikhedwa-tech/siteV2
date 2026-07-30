import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Play, Sparkles, Terminal, ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useLang } from '@/context/useLang';
import { useCountUp } from '@/hooks/useCountUp';

const kpis = [
  { target: 45, suffix: '', key: 'hero.kpi.tests' },
  { target: 28, suffix: '+', key: 'hero.kpi.artifacts' },
  { target: 5, suffix: '', key: 'hero.kpi.cases' },
  { target: 4, suffix: '', key: 'hero.kpi.lanes' },
];

function Kpi({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, value } = useCountUp<HTMLDivElement>(target);
  return (
    <div ref={ref} className="glass-panel ring-hover rounded-2xl px-4 py-3">
      <div className="mono count-up text-2xl font-bold text-primary sm:text-3xl">
        {value}
        {suffix}
      </div>
      <div className="mt-0.5 text-[11px] leading-snug text-muted">{label}</div>
    </div>
  );
}

const linesRu = [
  '$ analyst init --domain "умный дом"',
  '-> выявлено 12 стейкхолдеров, 34 потребности',
  '$ analyst refine --requirements',
  '-> 45 требований: атомарны, проверяемы, трассируемы',
  '$ analyst model --er --dfd --sequence',
  '-> 9 сущностей, 14 потоков, 6 сценариев',
  '$ analyst verify --traceability',
  '-> покрытие требований тестами: 100%',
  '$ analyst handoff --to dev,qa',
  '-> процесс завершён, артефакты переданы',
];

const linesEn = [
  '$ analyst init --domain "smart home"',
  '-> 12 stakeholders found, 34 needs captured',
  '$ analyst refine --requirements',
  '-> 45 requirements: atomic, testable, traceable',
  '$ analyst model --er --dfd --sequence',
  '-> 9 entities, 14 data flows, 6 scenarios',
  '$ analyst verify --traceability',
  '-> requirement test coverage: 100%',
  '$ analyst handoff --to dev,qa',
  '-> process complete, artifacts delivered',
];

/** Terminal-style stream of analyst actions, typed line by line. */
function AnalystTerminal() {
  const { t, lang } = useLang();
  const [shown, setShown] = useState<string[]>([]);
  const [typing, setTyping] = useState('');

  useEffect(() => {
    const lines = lang === 'ru' ? linesRu : linesEn;
    setShown([]);
    setTyping('');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(lines);
      return;
    }

    let line = 0;
    let char = 0;
    let cancelled = false;
    let timer = 0;

    const tick = () => {
      if (cancelled) return;
      const current = lines[line];
      if (char < current.length) {
        char += 1;
        setTyping(current.slice(0, char));
        timer = window.setTimeout(tick, 18);
        return;
      }
      setShown(prev => [...prev, current]);
      setTyping('');
      char = 0;
      line = (line + 1) % lines.length;
      if (line === 0) {
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setShown([]);
          tick();
        }, 2600);
      } else {
        timer = window.setTimeout(tick, 360);
      }
    };

    timer = window.setTimeout(tick, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lang]);

  return (
    <div className="glass-panel relative overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        </span>
        <span className="mono ml-1 flex items-center gap-1.5 text-[11px] text-muted">
          <Terminal className="h-3 w-3" /> {t('hero.terminal.title')}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-10 h-24 scanline" />
      <div className="mono relative h-[268px] overflow-hidden px-4 py-3 text-[11.5px] leading-relaxed">
        {shown.map((l, i) => (
          <div key={`${l}-${i}`} className={l.startsWith('$') ? 'text-primary' : 'text-muted'}>
            {l}
          </div>
        ))}
        {typing && (
          <div className={`type-caret ${typing.startsWith('$') ? 'text-primary' : 'text-muted'}`}>{typing}</div>
        )}
      </div>
    </div>
  );
}

export function HeroSection() {
  const { t } = useLang();

  return (
    <section className="relative overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="container-page relative">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <span className="chip chip-active mb-5">
                <Sparkles className="h-3.5 w-3.5" /> {t('hero.badge')}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {t('hero.title.1')} <span className="gradient-text text-glow">{t('hero.title.hl')}</span>{' '}
                {t('hero.title.2')}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">{t('hero.text')}</p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#process" className="btn-primary">
                  <Play className="h-4 w-4" /> {t('hero.cta.run')}
                </a>
                <Link to="/projects/stets-home" className="btn-ghost">
                  {t('hero.cta.case')} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/contact" className="btn-ghost">
                  <Mail className="h-4 w-4" /> {t('hero.cta.contact')}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {kpis.map(k => (
                  <Kpi key={k.key} target={k.target} suffix={k.suffix} label={t(k.key)} />
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <AnalystTerminal />
          </Reveal>
        </div>

        <Reveal delay={420}>
          <a
            href="#process"
            className="mt-14 flex items-center justify-center gap-2 text-xs text-muted transition-colors hover:text-primary"
          >
            {t('common.scroll')} <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
