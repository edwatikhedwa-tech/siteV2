import { Link } from 'react-router-dom';
import {
  ArrowRight, Brain, Search, Layers, CheckSquare,
  FileText, Database, Workflow, Monitor, TestTube, BookOpen,
  Sparkles, Map, Mail, Send, GraduationCap,
  Briefcase, FolderGit2, PenTool, Rocket, UserSearch,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { TiltCard } from '@/components/TiltCard';
import { HeroSection } from '@/components/HeroSection';
import { BpmnProcess } from '@/components/bpmn/BpmnProcess';
import { ArtifactsSection } from '@/components/ArtifactsSection';
import { StackSection } from '@/components/StackSection';
import { useLang } from '@/context/useLang';
import { SolutionMap } from '@/components/diagrams/SolutionMap';
import { ThinkingBlock } from '@/components/ThinkingBlock';
import { ERDiagram } from '@/components/diagrams/ERDiagram';
import { projects, skills, learningNow } from '@/data/portfolio';

const approachCards = [
  { icon: Search, title: 'Анализ задачи', text: 'Определяю пользователей, цели, ограничения и проблемные сценарии.' },
  { icon: Layers, title: 'Проектирование решения', text: 'Связываю требования, данные, API, интерфейсы и процессы.' },
  { icon: CheckSquare, title: 'Проверка', text: 'Продумываю тестовые сценарии и проверяю согласованность артефактов.' },
];

const mainCaseArtifacts = [
  { icon: FileText, label: 'Требования' },
  { icon: Database, label: 'ER-модель' },
  { icon: Workflow, label: 'DFD' },
  { icon: BookOpen, label: 'Словарь данных' },
  { icon: Monitor, label: 'Структура интерфейса' },
  { icon: PenTool, label: 'Figma-прототип' },
  { icon: TestTube, label: 'ПМИ' },
  { icon: CheckSquare, label: '45 тест-кейсов' },
];

const journey = [
  { icon: GraduationCap, label: 'Обучение', text: 'Курс «Системный аналитик» — Яндекс Практикум' },
  { icon: FolderGit2, label: 'Учебные проекты', text: 'Chatty 2.0, Otium, «Вита», «Накарабине» — восстановленная версия' },
  { icon: Briefcase, label: 'Дипломный проект', text: 'Stets Home — умный дом' },
  { icon: PenTool, label: 'Доработка портфолио', text: 'Связывание артефактов и проверка' },
  { icon: Rocket, label: 'Поиск первой позиции', text: 'Junior System Analyst, стажировки' },
];

export function HomePage() {
  const { t } = useLang();

  return (
    <div className="pb-20">
      {/* Block 1: Hero */}
      <HeroSection />

      {/* Block 1b: Executable BPMN process — the centrepiece */}
      <section id="process" className="scroll-mt-24 py-10 sm:py-12">
        <div className="container-page">
          <Reveal>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <Workflow className="h-4 w-4" /> {t('bpmn.eyebrow')}
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {t('bpmn.title.1')} <span className="gradient-text text-glow">{t('bpmn.title.hl')}</span>{' '}
              {t('bpmn.title.2')}
            </h2>
            <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-muted">{t('bpmn.lead')}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-6 sm:mt-8">
              <BpmnProcess />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Block 1c: Artifacts left behind by each step */}
      <ArtifactsSection />

      {/* Block 1d: Tooling */}
      <StackSection />

      {/* Block 2: Brief intro */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Показываю не количество проектов, а <span className="gradient-text">качество подхода</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-5 max-w-2xl text-lg text-muted">
              У меня пока нет коммерческого опыта, поэтому в портфолио я показываю не только итоговые документы,
              но и сам процесс работы: как разбираюсь в задаче, формулирую вопросы, описываю требования, строю
              модели, проверяю согласованность решений и фиксирую улучшения.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {approachCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <TiltCard className="card h-full rounded-2xl p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted">{c.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Block 3: Main case */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-orange">
              <Sparkles className="h-4 w-4" /> Главный дипломный кейс
            </div>
          </Reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Stets Home</h2>
              <p className="mt-1 text-lg text-muted">Приложение для управления умным домом</p>
              <p className="mt-5 text-muted">
                Дипломный учебный проект по требованиям к регистрации, домам, комнатам, устройствам, сценариям,
                энергосбережению и статистике. Связанные материалы и ограничения разобраны внутри кейса.
              </p>
              <div className="mt-5 rounded-xl border-l-4 border-primary bg-bg-soft/60 p-4">
                <p className="font-semibold">
                  Связал пользовательские требования, предметную модель, потоки данных, интерфейс и проверку решения.
                </p>
              </div>
              <Link to="/projects/stets-home" className="btn-primary mt-6">
                Разобрать проект по шагам <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
                {mainCaseArtifacts.map((a, i) => (
                  <div
                    key={a.label}
                    className="card flex items-center gap-3 rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                    style={{ animation: `pageIn 0.5s ${i * 80}ms both` }}
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
                      <a.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium">{a.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="mt-8 card rounded-2xl p-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                Фрагмент ER-модели
              </div>
              <ERDiagram />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Block 4: Solution map */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <Map className="h-4 w-4" /> Главная интерактивная фишка
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Карта решения</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Интерактивная схема, которая показывает связь между элементами проекта: требование → сущности в
              ER-модели → поток данных в DFD → экран в прототипе → тест-кейс в ПМИ.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8">
              <SolutionMap />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Block 5: Thinking */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-accent">
              <Brain className="h-4 w-4" /> Режим «Как я думаю»
            </div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              От задачи до проверки — <span className="gradient-text">пошагово</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              Семь этапов аналитического пути с реальными примерами из проектов.
            </p>
          </Reveal>
          <div className="mt-10">
            <ThinkingBlock compact />
          </div>
          <Reveal>
            <div className="mt-8 text-center">
              <Link to="/thinking" className="btn-ghost">
                Полный разбор «Как я думаю» <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Block 6: Projects */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Проекты</h2>
            <p className="mt-4 max-w-2xl text-muted">
              Четыре содержательных кейса и одна восстановленная учебная версия: требования, API, командная работа, диплом и честно отмеченные ограничения.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i * 100}>
                <TiltCard className="card group h-full rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="chip chip-active">{p.status}</span>
                      <h3 className="mt-3 text-2xl font-bold">{p.name}</h3>
                      <p className="text-sm text-muted">{p.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted">{p.description}</p>
                  <p className="mt-4 rounded-lg border-l-4 border-accent/50 bg-bg-soft/50 p-3 text-sm font-medium">
                    {p.mainThought}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map(t => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-muted">
                      {p.type === 'team' ? 'Командный' : 'Индивидуальный'} · {p.role}
                    </span>
                    <Link to={`/projects/${p.slug}`} className="btn-ghost !px-4 !py-2 !text-xs">
                      Открыть кейс <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Block 7: Skills */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Навыки с <span className="gradient-text">доказательствами</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted">
              Каждый навык связан с реальным проектом и конкретным артефактом. Без процентов и шкаол —
              только связь с работой.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <div className="card group h-full rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <h3 className="text-base font-semibold">{s.name}</h3>
                  <p className="mt-1.5 text-xs text-muted">{s.description}</p>
                  <div className="mt-3 space-y-1.5">
                    {s.projects.map(pr => (
                      <div key={pr.name} className="flex items-center gap-2 text-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span className="font-medium">{pr.name}</span>
                        <span className="text-muted">— {pr.artifact}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/skills" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Посмотреть доказательство <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <div className="mt-8 card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-muted">Изучаю сейчас</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {learningNow.map(l => (
                  <span key={l} className="chip border-orange/40 text-orange">{l}</span>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">
                Эти навыки не отмечены как подтверждённые проектами — они в процессе изучения.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Block 8: About */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Начинаю карьеру в системном анализе</h2>
          </Reveal>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className="space-y-4 text-muted">
                <p>
                  Я завершил курс «Системный аналитик» от Яндекс Практикума и сейчас ищу первую работу в профессии.
                </p>
                <p>
                  Во время обучения я работал с требованиями, пользовательскими сценариями, моделями данных, DFD,
                  API, прототипами и тестовыми сценариями.
                </p>
                <p>
                  Мне нравится разбираться в сложных задачах, находить связи между потребностями пользователей и
                  техническими решениями, а затем превращать неопределённость в понятную структуру.
                </p>
                <p>
                  Сейчас я хочу присоединиться к команде, где смогу работать с реальными задачами, получать обратную
                  связь и развиваться как системный аналитик.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card rounded-2xl p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">Путь развития</h3>
                <ol className="relative space-y-5 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-border-strong">
                  {journey.map((j, i) => (
                    <li key={j.label} className="relative flex items-start gap-4 pl-1">
                      <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                        <j.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-semibold">{i + 1}. {j.label}</div>
                        <div className="text-xs text-muted">{j.text}</div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Block 9: Contacts */}
      <section className="py-16">
        <div className="container-page">
          <Reveal>
            <div className="card relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-[80px]" />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Готов обсудить аналитическую задачу</h2>
                <p className="mt-4 max-w-xl text-muted">
                  Открыт к позициям Junior System Analyst, стажировкам, командным pet-проектам и профессиональному общению.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    { icon: UserSearch, label: 'Имя и фамилия', value: 'Добавить перед публикацией' },
                    { icon: Mail, label: 'Email', value: 'Добавить перед публикацией' },
                    { icon: Send, label: 'Telegram', value: 'Добавить перед публикацией' },
                  ].map(c => (
                    <div key={c.label} className="flex items-center gap-3 rounded-xl border border-border bg-bg-soft/50 p-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/10 text-primary">
                        <c.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-xs text-muted">{c.label}</div>
                        <div className="text-sm font-medium">{c.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">
                    <Mail className="h-4 w-4" /> Перейти к контактам
                  </Link>
                  <Link to="/about" className="btn-ghost">
                    Подробнее обо мне <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
