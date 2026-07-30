import { Reveal } from '@/components/Reveal';
import {
  GraduationCap, FolderGit2, Briefcase, PenTool, Rocket,
  BookOpen, Target, Users, Lightbulb,
} from 'lucide-react';

const journey = [
  { icon: GraduationCap, label: 'Обучение', text: 'Курс «Системный аналитик» — Яндекс Практикум. Требования, модели данных, DFD, API, прототипы, тестирование.' },
  { icon: FolderGit2, label: 'Учебные проекты', text: 'Chatty 2.0 — спецификация, Otium — API, «Вита» — командный MVP.' },
  { icon: Briefcase, label: 'Дипломный проект', text: 'Stets Home — умный дом: требования, ER, DFD, прототип, 45 тест-кейсов.' },
  { icon: PenTool, label: 'Доработка портфолио', text: 'Связывание артефактов, проверка согласованности, честное описание процесса.' },
  { icon: Rocket, label: 'Поиск первой позиции', text: 'Junior System Analyst, стажировки, pet-проекты.' },
];

const values = [
  { icon: Target, title: 'Структура из неопределённости', text: 'Превращаю размытые задачи в требования, модели и проверяемые сценарии.' },
  { icon: Users, title: 'Пользователь в центре', text: 'Начинаю с пользователей, целей и проблемных сценариев, а не с технологий.' },
  { icon: Lightbulb, title: 'Честность перед опытом', text: 'Не выдаю учебные проекты за коммерческие. Замечаю ошибки и фиксирую улучшения.' },
];

export function AboutPage() {
  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Начинаю карьеру в <span className="gradient-text">системном анализе</span>
          </h1>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="space-y-4 text-lg text-muted">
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
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                <BookOpen className="h-4 w-4" /> Позиционирование
              </h2>
              <p className="text-sm font-medium">
                Начинающий системный аналитик, который превращает пользовательские задачи в понятные требования,
                модели данных, API-описания, прототипы и планы проверки.
              </p>
              <div className="mt-4 rounded-lg border-l-4 border-orange/50 bg-bg-soft/50 p-3 text-xs text-muted">
                Не использую формулировки: опытный аналитик, эксперт, коммерческие проекты,
                реализованные продукты, работа с реальными заказчиками.
              </div>
            </div>
          </Reveal>
        </div>

        {/* Values */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="card h-full rounded-2xl p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Journey */}
        <Reveal>
          <h2 className="mt-16 text-3xl font-bold tracking-tight">Путь развития</h2>
        </Reveal>
        <div className="mt-8">
          <ol className="relative space-y-6 before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-border-strong">
            {journey.map((j, i) => (
              <Reveal key={j.label} delay={i * 80}>
                <li className="relative flex items-start gap-5 pl-1">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                    <j.icon className="h-5 w-5" />
                  </span>
                  <div className="card flex-1 rounded-xl p-5">
                    <div className="flex items-center gap-2">
                      <span className="mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="text-base font-semibold">{j.label}</h3>
                    </div>
                    <p className="mt-1.5 text-sm text-muted">{j.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
