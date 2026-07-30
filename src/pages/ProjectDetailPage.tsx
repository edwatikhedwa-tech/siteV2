import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, FileText, Database, Workflow, Monitor,
  TestTube, Users, AlertTriangle, Lightbulb, CheckSquare, Link2,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { ERDiagram } from '@/components/diagrams/ERDiagram';
import { DFDDiagram } from '@/components/diagrams/DFDDiagram';
import { SequenceDiagram } from '@/components/diagrams/SequenceDiagram';
import { NacarabineModelDiagram } from '@/components/diagrams/NacarabineModelDiagram';
import { getProject } from '@/data/portfolio';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;
  const [mode, setMode] = useState<'short' | 'technical'>('short');

  if (!project) {
    return (
      <div className="container-page pt-32 pb-20 text-center">
        <h1 className="text-2xl font-bold">Проект не найден</h1>
        <Link to="/projects" className="btn-ghost mt-6">
          <ArrowLeft className="h-4 w-4" /> К проектам
        </Link>
      </div>
    );
  }

  const showER = project.id === 'stets-home';
  const showDFD = project.id === 'stets-home' || project.id === 'vita';
  const showSeq = project.id === 'otium';
  const showNacarabineModel = project.id === 'nacarabine';

  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Все проекты
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={60}>
          <div className="mt-6">
            <span className="chip chip-active">{project.status}</span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{project.name}</h1>
            <p className="mt-1 text-lg text-muted">{project.tagline}</p>
            <p className="mt-5 max-w-2xl text-muted">{project.description}</p>
            {project.id === 'nacarabine' && (
              <div className="mt-5 flex max-w-3xl items-start gap-3 rounded-xl border border-orange/40 bg-orange/10 p-4 text-sm">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span>
                  Оригинал решения утрачен. Ниже показана новая восстановленная версия по файлам «Проект 2.pdf»,
                  «Часть 1.pdf» и исходной спецификации; выдавать её за возвращённый файл нельзя.
                </span>
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map(t => <span key={t} className="chip">{t}</span>)}
            </div>
            <p className="mt-4 rounded-lg border-l-4 border-primary bg-bg-soft/60 p-4 font-medium">
              {project.mainThought}
            </p>
          </div>
        </Reveal>

        {/* Meta */}
        <Reveal delay={100}>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">Тип проекта</div>
              <div className="mt-1 text-sm font-medium">{project.type === 'team' ? 'Командный' : 'Индивидуальный'}</div>
            </div>
            <div className="card rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">Роль автора</div>
              <div className="mt-1 text-sm font-medium">{project.role}</div>
            </div>
            <div className="card rounded-xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted">Основные артефакты</div>
              <div className="mt-1 text-sm font-medium">{project.tags.join(', ')}</div>
            </div>
          </div>
        </Reveal>

        {/* Mode toggle */}
        <Reveal delay={120}>
          <div className="mt-10 inline-flex rounded-xl border border-border bg-bg-soft/50 p-1">
            <button
              onClick={() => setMode('short')}
              aria-pressed={mode === 'short'}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${mode === 'short' ? 'bg-primary text-white shadow-glow' : 'text-muted hover:text-ink'}`}
            >
              Коротко
            </button>
            <button
              onClick={() => setMode('technical')}
              aria-pressed={mode === 'technical'}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${mode === 'technical' ? 'bg-primary text-white shadow-glow' : 'text-muted hover:text-ink'}`}
            >
              Технический разбор
            </button>
          </div>
        </Reveal>

        {/* Short mode */}
        {mode === 'short' && (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <TiltCard className="card h-full rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  <FileText className="h-4 w-4" /> Задача
                </h3>
                <p className="mt-3 text-sm">{project.short.task}</p>
              </TiltCard>
            </Reveal>
            <Reveal delay={80}>
              <TiltCard className="card h-full rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  <Users className="h-4 w-4" /> Роль
                </h3>
                <p className="mt-3 text-sm">{project.short.role}</p>
              </TiltCard>
            </Reveal>
            <Reveal>
              <div className="card rounded-2xl p-6 lg:col-span-2">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                  <CheckSquare className="h-4 w-4" /> Основные действия
                </h3>
                <ul className="mt-4 space-y-2">
                  {project.short.actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <TiltCard className="card h-full rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
                  <Lightbulb className="h-4 w-4" /> Результат
                </h3>
                <p className="mt-3 text-sm">{project.short.result}</p>
              </TiltCard>
            </Reveal>
            <Reveal delay={120}>
              <div className="card rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
                  <CheckSquare className="h-4 w-4" /> Полученные навыки
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.short.skills.map(s => <span key={s} className="chip chip-active">{s}</span>)}
                </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* Technical mode */}
        {mode === 'technical' && (
          <div className="mt-8 space-y-6">
            {project.technical.task && (
              <Reveal>
                <Section icon={FileText} title="Исходная задача" color="primary">
                  <p className="text-sm">{project.technical.task}</p>
                  {project.technical.users && (
                    <div className="mt-4">
                      <div className="text-xs font-semibold uppercase tracking-wide text-muted">Пользователи</div>
                      <ul className="mt-2 space-y-1.5">
                        {project.technical.users.map((u, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Section>
              </Reveal>
            )}

            {project.technical.constraints && (
              <Reveal>
                <Section icon={AlertTriangle} title="Ограничения" color="orange">
                  <ul className="space-y-2">
                    {project.technical.constraints.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" /> {c}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.technical.assumptions && (
              <Reveal>
                <Section icon={AlertTriangle} title="Допущения восстановленной версии" color="orange">
                  <ul className="space-y-2">
                    {project.technical.assumptions.map((assumption, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" /> {assumption}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.technical.requirements && (
              <Reveal>
                <Section icon={FileText} title="Требования" color="primary">
                  <ul className="space-y-2">
                    {project.technical.requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mono mt-0.5 shrink-0 text-xs text-primary">FR-{String(i + 1).padStart(2, '0')}</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.technical.useCases && (
              <Reveal>
                <Section icon={Users} title="Пользовательские сценарии" color="accent">
                  <div className="grid gap-2 sm:grid-cols-2">
                    {project.technical.useCases.map((u, i) => (
                      <div key={i} className="rounded-lg border border-border bg-bg-soft/50 p-3 text-sm mono">{u}</div>
                    ))}
                  </div>
                </Section>
              </Reveal>
            )}

            {(project.technical.diagrams || showER || showDFD || showSeq) && (
              <Reveal>
                <Section icon={Workflow} title="Диаграммы" color="accent">
                  {project.technical.diagrams && (
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technical.diagrams.map((d, i) => <span key={i} className="chip">{d}</span>)}
                    </div>
                  )}
                  {showER && (
                    <div className="card rounded-xl p-4">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">ER-диаграмма</div>
                      <ERDiagram />
                    </div>
                  )}
                  {showDFD && (
                    <div className="mt-4 card rounded-xl p-4">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">DFD</div>
                      <DFDDiagram variant={project.id === 'vita' ? 'vita' : 'stets'} />
                    </div>
                  )}
                  {showSeq && (
                    <div className="card rounded-xl p-4">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Sequence diagram</div>
                      <SequenceDiagram />
                    </div>
                  )}
                  {showNacarabineModel && (
                    <div className="card mt-4 rounded-xl p-4">
                      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Логическая модель 3НФ — восстановленная версия</div>
                      <NacarabineModelDiagram />
                    </div>
                  )}
                </Section>
              </Reveal>
            )}

            {project.technical.dataModel && (
              <Reveal>
                <Section icon={Database} title="Модель данных" color="accent">
                  <p className="text-sm">{project.technical.dataModel}</p>
                </Section>
              </Reveal>
            )}

            {project.technical.dataDictionary && (
              <Reveal>
                <Section icon={Database} title="Словарь данных — восстановленная версия" color="primary">
                  <div className="grid gap-4 lg:grid-cols-2">
                    {project.technical.dataDictionary.map(table => (
                      <div key={table.table} className="rounded-xl border border-border bg-bg-soft/50 p-4">
                        <h3 className="mono text-sm font-bold text-primary">{table.table}</h3>
                        <p className="mt-2 text-xs text-muted">{table.purpose}</p>
                        <ul className="mt-3 space-y-1.5">
                          {table.fields.map(field => (
                            <li key={field} className="text-xs leading-relaxed">{field}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Section>
              </Reveal>
            )}

            {project.technical.traceability && (
              <Reveal>
                <Section icon={CheckSquare} title="Трассировка требований" color="accent">
                  <div className="overflow-x-auto rounded-xl border border-border">
                    <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                      <thead className="bg-bg-soft/70 text-muted">
                        <tr>
                          <th className="border-b border-border px-3 py-2 font-semibold">Источник</th>
                          <th className="border-b border-border px-3 py-2 font-semibold">Артефакт</th>
                          <th className="border-b border-border px-3 py-2 font-semibold">Проверка</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.technical.traceability.map(row => (
                          <tr key={row.source} className="align-top even:bg-bg-soft/30">
                            <td className="border-b border-border px-3 py-2 mono text-primary">{row.source}</td>
                            <td className="border-b border-border px-3 py-2">{row.artifact}</td>
                            <td className="border-b border-border px-3 py-2 text-muted">{row.verification}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Section>
              </Reveal>
            )}

            {project.technical.api && (
              <Reveal>
                <Section icon={Database} title="API" color="orange">
                  <pre className="overflow-x-auto rounded-xl border border-border bg-bg-soft/60 p-4 mono text-xs leading-relaxed text-muted">
{project.technical.api}
                  </pre>
                </Section>
              </Reveal>
            )}

            {project.technical.prototype && (
              <Reveal>
                <Section icon={Monitor} title="Прототип" color="primary">
                  <p className="text-sm">{project.technical.prototype}</p>
                </Section>
              </Reveal>
            )}

            {project.technical.testing && (
              <Reveal>
                <Section icon={TestTube} title="Проверка решения" color="accent">
                  <ul className="space-y-2">
                    {project.technical.testing.map((t, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> {t}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.technical.errors && (
              <Reveal>
                <Section icon={AlertTriangle} title="Ошибки первоначальной версии" color="error">
                  <ul className="space-y-2">
                    {project.technical.errors.map((e, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-error" /> {e}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.technical.improvements && (
              <Reveal>
                <Section icon={Lightbulb} title="Что автор улучшил бы сейчас" color="orange">
                  <ul className="space-y-2">
                    {project.technical.improvements.map((im, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" /> {im}
                      </li>
                    ))}
                  </ul>
                </Section>
              </Reveal>
            )}

            {project.links && project.links.length > 0 && (
              <Reveal>
                <Section icon={Link2} title="Публичные материалы" color="primary">
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost !text-xs !py-2"
                      >
                        <Link2 className="h-3.5 w-3.5" /> {l.label}
                      </a>
                    ))}
                  </div>
                </Section>
              </Reveal>
            )}
          </div>
        )}

        {/* Thinking examples */}
        <Reveal>
          <div className="mt-12">
            <h2 className="text-2xl font-bold">Как я думал в этом проекте</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.thinkingExamples.map((ex, i) => (
                <div key={i} className="card rounded-xl p-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-accent">{ex.label}</div>
                  <p className="mt-1.5 text-sm">{ex.content}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Nav */}
        <Reveal>
          <div className="mt-12 flex justify-between">
            <Link to="/projects" className="btn-ghost">
              <ArrowLeft className="h-4 w-4" /> Все проекты
            </Link>
            <Link to="/thinking" className="btn-ghost">
              Как я думаю <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Section({
  icon: Icon, title, color, children,
}: {
  icon: typeof FileText; title: string; color: string; children: React.ReactNode;
}) {
  return (
    <div className="card rounded-2xl p-6">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide" style={{ color: `rgb(var(--${color}))` }}>
        <Icon className="h-4 w-4" /> {title}
      </h3>
      {children}
    </div>
  );
}
