import {
  FileText, Database, Workflow, Monitor, TestTube, BookOpen,
  GitBranch, PenTool, Layers,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { useLang } from '@/context/useLang';
import type { Bi } from '@/i18n/dict';

type Artifact = {
  icon: typeof FileText;
  name: Bi;
  source: Bi;
  check: Bi;
};

const artifacts: Artifact[] = [
  {
    icon: FileText,
    name: { ru: 'Спецификация требований', en: 'Requirements specification' },
    source: { ru: 'Интервью со стейкхолдерами и анализ домена', en: 'Stakeholder interviews and domain analysis' },
    check: { ru: 'Каждое требование атомарно, проверяемо и трассируемо до теста', en: 'Every requirement is atomic, testable and traceable to a test' },
  },
  {
    icon: Layers,
    name: { ru: 'Use cases и user stories', en: 'Use cases and user stories' },
    source: { ru: 'Сценарии пользователей и границы системы', en: 'User scenarios and system boundaries' },
    check: { ru: 'Прогон основного и альтернативных потоков, покрытие исключений', en: 'Main and alternate flows walked through, exceptions covered' },
  },
  {
    icon: Database,
    name: { ru: 'ER-модель и словарь данных', en: 'ER model and data dictionary' },
    source: { ru: 'Сущности, извлечённые из требований', en: 'Entities extracted from the requirements' },
    check: { ru: 'Нормализация, ключи, кардинальности, единые типы и наименования', en: 'Normalisation, keys, cardinalities, consistent types and naming' },
  },
  {
    icon: Workflow,
    name: { ru: 'DFD и BPMN-процессы', en: 'DFD and BPMN processes' },
    source: { ru: 'Потоки данных и бизнес-логика', en: 'Data flows and business logic' },
    check: { ru: 'Нет висящих потоков, каждый процесс имеет вход и выход', en: 'No dangling flows, every process has an input and an output' },
  },
  {
    icon: GitBranch,
    name: { ru: 'API-контракты', en: 'API contracts' },
    source: { ru: 'Sequence-диаграммы и интеграционные точки', en: 'Sequence diagrams and integration points' },
    check: { ru: 'Коды ответов, схемы, идемпотентность, обработка ошибок', en: 'Response codes, schemas, idempotency, error handling' },
  },
  {
    icon: PenTool,
    name: { ru: 'Прототип интерфейса', en: 'Interface prototype' },
    source: { ru: 'Структура экранов из пользовательских сценариев', en: 'Screen structure derived from user scenarios' },
    check: { ru: 'Каждое поле связано с атрибутом модели данных', en: 'Every field maps to a data-model attribute' },
  },
  {
    icon: Monitor,
    name: { ru: 'Матрица трассировки', en: 'Traceability matrix' },
    source: { ru: 'Связь требование, модель, экран и тест', en: 'Requirement, model, screen and test links' },
    check: { ru: 'Ни одного требования без теста и ни одного теста без требования', en: 'No requirement without a test and no test without a requirement' },
  },
  {
    icon: TestTube,
    name: { ru: 'ПМИ и тест-кейсы', en: 'Test plan and test cases' },
    source: { ru: 'Приёмочные критерии требований', en: 'Acceptance criteria of the requirements' },
    check: { ru: '45 тест-кейсов: позитивные, негативные и граничные', en: '45 test cases: positive, negative and boundary' },
  },
  {
    icon: BookOpen,
    name: { ru: 'Документация решения', en: 'Solution documentation' },
    source: { ru: 'Собранные и согласованные артефакты', en: 'Assembled and agreed artifacts' },
    check: { ru: 'Один источник правды, версионирование изменений', en: 'Single source of truth, versioned changes' },
  },
];

export function ArtifactsSection() {
  const { t, pick } = useLang();

  return (
    <section id="artifacts" className="py-20">
      <div className="container-page">
        <Reveal>
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-accent">
            <Layers className="h-4 w-4" /> {t('art.eyebrow')}
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('art.title')}</h2>
          <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">{t('art.lead')}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artifacts.map((a, i) => (
            <Reveal key={a.name.en} delay={(i % 3) * 90}>
              <TiltCard className="glass-panel ring-hover group h-full rounded-2xl p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <a.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold leading-snug">{pick(a.name)}</h3>

                <div className="mt-3 space-y-2 text-xs leading-relaxed">
                  <div>
                    <span className="mono text-[10px] uppercase tracking-wide text-muted">{t('art.source')}</span>
                    <p className="mt-0.5 text-muted">{pick(a.source)}</p>
                  </div>
                  <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                    <span className="mono text-[10px] uppercase tracking-wide text-success">{t('art.check')}</span>
                    <p className="mt-0.5 text-muted">{pick(a.check)}</p>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
