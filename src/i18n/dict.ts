export type Bi = { ru: string; en: string };

export const dict: Record<string, Bi> = {
  /* nav */
  'nav.home': { ru: 'Главная', en: 'Home' },
  'nav.process': { ru: 'Процесс', en: 'Process' },
  'nav.projects': { ru: 'Проекты', en: 'Projects' },
  'nav.thinking': { ru: 'Как я думаю', en: 'How I think' },
  'nav.skills': { ru: 'Навыки', en: 'Skills' },
  'nav.about': { ru: 'Обо мне', en: 'About' },
  'nav.contact': { ru: 'Контакты', en: 'Contact' },
  'nav.brand': { ru: 'SA Portfolio', en: 'SA Portfolio' },
  'nav.menu': { ru: 'Меню', en: 'Menu' },
  'nav.theme': { ru: 'Переключить тему', en: 'Toggle theme' },
  'nav.lang': { ru: 'Сменить язык', en: 'Switch language' },

  /* hero */
  'hero.badge': {
    ru: 'Открыт к позициям Junior System Analyst и стажировкам',
    en: 'Open to Junior System Analyst roles and internships',
  },
  'hero.title.1': { ru: 'Превращаю неопределённость в', en: 'I turn ambiguity into' },
  'hero.title.hl': { ru: 'исполняемый процесс', en: 'an executable process' },
  'hero.title.2': { ru: 'и проверяемые требования', en: 'and verifiable requirements' },
  'hero.text': {
    ru: 'Начинающий системный аналитик. Ниже — не текст о работе аналитика, а живой BPMN-процесс, который вы можете запустить: токены пойдут по потокам, шлюзы примут решения, а на каждом шаге появятся реальные артефакты.',
    en: 'Junior system analyst. Below is not a text about analysis work — it is a live BPMN process you can run: tokens travel along the flows, gateways make decisions, and every step produces real artifacts.',
  },
  'hero.cta.run': { ru: 'Запустить процесс', en: 'Run the process' },
  'hero.cta.case': { ru: 'Главный кейс', en: 'Main case' },
  'hero.cta.contact': { ru: 'Контакты', en: 'Contact' },
  'hero.kpi.artifacts': { ru: 'артефактов в кейсах', en: 'artifacts in cases' },
  'hero.kpi.tests': { ru: 'тест-кейсов в ПМИ', en: 'test cases in the test plan' },
  'hero.kpi.cases': { ru: 'разобранных проекта', en: 'documented projects' },
  'hero.kpi.lanes': { ru: 'роли в процессе', en: 'roles in the process' },
  'hero.terminal.title': { ru: 'поток работы аналитика', en: 'analyst workflow stream' },

  /* bpmn section */
  'bpmn.eyebrow': { ru: 'Исполняемая диаграмма', en: 'Executable diagram' },
  'bpmn.title.1': { ru: 'Как работает', en: 'How a' },
  'bpmn.title.hl': { ru: 'системный аналитик', en: 'system analyst' },
  'bpmn.title.2': { ru: '— в виде BPMN-процесса', en: 'works — as a BPMN process' },
  'bpmn.lead': {
    ru: 'Пул с четырьмя дорожками, задачи, эксклюзивные шлюзы, циклы возврата и объекты данных. Нажмите «Запуск» — движок проведёт токен по процессу, включая доработку требований и возврат из тестирования.',
    en: 'A pool with four lanes, tasks, exclusive gateways, rework loops and data objects. Press Run — the engine drives a token through the process, including requirement clarification and a return from testing.',
  },
  'bpmn.run': { ru: 'Запуск', en: 'Run' },
  'bpmn.pause': { ru: 'Пауза', en: 'Pause' },
  'bpmn.step': { ru: 'Шаг', en: 'Step' },
  'bpmn.reset': { ru: 'Сброс', en: 'Reset' },
  'bpmn.speed': { ru: 'Скорость', en: 'Speed' },
  'bpmn.log': { ru: 'Журнал выполнения', en: 'Execution log' },
  'bpmn.log.empty': {
    ru: 'Процесс не запущен. Нажмите «Запуск», чтобы создать экземпляр процесса.',
    en: 'Process is idle. Press Run to create a process instance.',
  },
  'bpmn.state': { ru: 'Состояние', en: 'State' },
  'bpmn.state.idle': { ru: 'ожидание', en: 'idle' },
  'bpmn.state.running': { ru: 'выполняется', en: 'running' },
  'bpmn.state.paused': { ru: 'пауза', en: 'paused' },
  'bpmn.state.done': { ru: 'завершён', en: 'completed' },
  'bpmn.progress': { ru: 'Прогресс', en: 'Progress' },
  'bpmn.instance': { ru: 'Экземпляр', en: 'Instance' },
  'bpmn.token': { ru: 'Токен', en: 'Token' },
  'bpmn.current': { ru: 'Текущий шаг', en: 'Current step' },
  'bpmn.artifacts': { ru: 'Артефакты шага', en: 'Step artifacts' },
  'bpmn.hint': {
    ru: 'Нажмите на любую задачу или шлюз — покажу, что аналитик делает на этом шаге и какие артефакты остаются.',
    en: 'Click any task or gateway — I will show what the analyst does there and which artifacts remain.',
  },
  'bpmn.legend': { ru: 'Нотация', en: 'Notation' },
  'bpmn.legend.start': { ru: 'Стартовое событие', en: 'Start event' },
  'bpmn.legend.task': { ru: 'Задача', en: 'Task' },
  'bpmn.legend.gateway': { ru: 'Эксклюзивный шлюз', en: 'Exclusive gateway' },
  'bpmn.legend.end': { ru: 'Завершающее событие', en: 'End event' },
  'bpmn.legend.data': { ru: 'Объект данных', en: 'Data object' },
  'bpmn.legend.loop': { ru: 'Цикл доработки', en: 'Rework loop' },
  'bpmn.role': { ru: 'Дорожка', en: 'Lane' },
  'bpmn.type.task': { ru: 'Задача', en: 'Task' },
  'bpmn.type.gateway': { ru: 'Шлюз', en: 'Gateway' },
  'bpmn.type.start': { ru: 'Событие', en: 'Event' },
  'bpmn.type.end': { ru: 'Событие', en: 'Event' },
  'bpmn.fullscreen': { ru: 'Во весь экран', en: 'Fullscreen' },
  'bpmn.exitFullscreen': { ru: 'Свернуть', en: 'Exit fullscreen' },
  'bpmn.loops': { ru: 'Итераций доработки', en: 'Rework iterations' },
  'bpmn.elapsed': { ru: 'Время', en: 'Elapsed' },

  /* artifacts section */
  'art.eyebrow': { ru: 'Артефакты', en: 'Artifacts' },
  'art.title': { ru: 'Что остаётся после аналитика', en: 'What the analyst leaves behind' },
  'art.lead': {
    ru: 'Каждый шаг процесса превращается в документ, модель или проверку. Наведите — увидите, откуда артефакт берётся и как проверяется.',
    en: 'Every process step becomes a document, a model or a check. Hover to see where each artifact comes from and how it is verified.',
  },
  'art.source': { ru: 'Источник', en: 'Source' },
  'art.check': { ru: 'Проверка', en: 'Verification' },

  /* stack */
  'stack.eyebrow': { ru: 'Инструменты', en: 'Tooling' },
  'stack.title': { ru: 'Стек системного аналитика', en: 'System analyst stack' },
  'stack.lead': {
    ru: 'Инструменты, в которых я работаю с требованиями, моделями, API и проверкой.',
    en: 'The tools I use for requirements, models, APIs and verification.',
  },

  /* misc */
  'common.more': { ru: 'Подробнее', en: 'Learn more' },
  'common.open': { ru: 'Открыть', en: 'Open' },
  'common.scroll': { ru: 'Листайте вниз', en: 'Scroll down' },
};

export function translate(lang: 'ru' | 'en', key: string): string {
  const entry = dict[key];
  if (!entry) return key;
  return entry[lang];
}
