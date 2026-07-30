import type { Bi } from '@/i18n/dict';

export type LaneId = 'biz' | 'sa' | 'dev' | 'qa';
export type NodeKind = 'start' | 'task' | 'gateway' | 'end';

export interface BpmnLane {
  id: LaneId;
  name: Bi;
  y: number;
  h: number;
  tone: 'orange' | 'primary' | 'success' | 'warning';
}

export interface BpmnNode {
  id: string;
  kind: NodeKind;
  lane: LaneId;
  cx: number;
  cy: number;
  label: Bi;
  /** short marker rendered inside the shape (BPMN task marker hint) */
  marker?: 'user' | 'manual' | 'service' | 'script';
  question?: Bi;
  summary?: Bi;
  artifacts?: Bi[];
  /** simulated business duration shown in the inspector */
  cost?: Bi;
}

export interface BpmnFlow {
  id: string;
  from: string;
  to: string;
  d: string;
  label?: Bi;
  kind?: 'default' | 'loop';
  /** label anchor point */
  lx?: number;
  ly?: number;
}

export interface BpmnDataObject {
  id: string;
  x: number;
  y: number;
  label: Bi;
  anchor: 'start' | 'end';
  tx: number;
  ty: number;
  attachTo: string;
}

export const CANVAS = { w: 1680, h: 620, laneLabelW: 118 };

export const TASK = { w: 156, h: 76 };

export const lanes: BpmnLane[] = [
  {
    id: 'biz',
    name: { ru: 'Заказчик / бизнес', en: 'Business / stakeholder' },
    y: 48,
    h: 130,
    tone: 'orange',
  },
  {
    id: 'sa',
    name: { ru: 'Системный аналитик', en: 'System analyst' },
    y: 178,
    h: 176,
    tone: 'primary',
  },
  {
    id: 'dev',
    name: { ru: 'Разработка', en: 'Engineering' },
    y: 354,
    h: 128,
    tone: 'success',
  },
  {
    id: 'qa',
    name: { ru: 'Тестирование', en: 'QA' },
    y: 482,
    h: 128,
    tone: 'warning',
  },
];

export const nodes: BpmnNode[] = [
  {
    id: 'start',
    kind: 'start',
    lane: 'biz',
    cx: 170,
    cy: 113,
    label: { ru: 'Появилась потребность', en: 'A business need appears' },
    summary: {
      ru: 'Бизнес формулирует боль в свободной форме: «пользователи теряются в настройках устройств». Ни требований, ни границ, ни критериев ещё нет.',
      en: 'The business states a pain in free form: "users get lost in device settings". No requirements, no scope, no acceptance criteria yet.',
    },
    artifacts: [
      { ru: 'Запрос заказчика в свободной форме', en: 'Free-form stakeholder request' },
      { ru: 'Контекст предметной области', en: 'Domain context' },
    ],
  },
  {
    id: 't_gather',
    kind: 'task',
    lane: 'sa',
    cx: 330,
    cy: 266,
    marker: 'user',
    label: { ru: 'Сбор требований', en: 'Elicit requirements' },
    summary: {
      ru: 'Выявляю акторов, цели, ограничения и запреты. Раскладываю запрос на функциональные требования, бизнес-правила и атрибуты качества с уникальными идентификаторами.',
      en: 'I identify actors, goals, constraints and non-goals, then split the request into functional requirements, business rules and quality attributes with unique IDs.',
    },
    artifacts: [
      { ru: 'Список акторов и их целей', en: 'Actors and their goals' },
      { ru: 'Функциональные требования TR-1…TR-7', en: 'Functional requirements TR-1…TR-7' },
      { ru: 'Бизнес-правила и ограничения', en: 'Business rules and constraints' },
      { ru: 'Открытые вопросы к заказчику', en: 'Open questions for the stakeholder' },
    ],
    cost: { ru: 'Кейс: Stets Home, Chatty 2.0', en: 'Cases: Stets Home, Chatty 2.0' },
  },
  {
    id: 'g1',
    kind: 'gateway',
    lane: 'sa',
    cx: 500,
    cy: 266,
    label: { ru: 'Требования однозначны?', en: 'Requirements unambiguous?' },
    question: { ru: 'Требования однозначны?', en: 'Requirements unambiguous?' },
    summary: {
      ru: 'Эксклюзивный шлюз. Проверяю каждое требование на проверяемость: есть ли измеримый критерий, нет ли двойного смысла и конфликтов между документами. Одно «зависит от» — и токен уходит на уточнение.',
      en: 'Exclusive gateway. I check every requirement for testability: is there a measurable criterion, is there any double meaning or conflict between documents. One "it depends" sends the token back to clarification.',
    },
    artifacts: [
      { ru: 'Чек-лист неоднозначностей', en: 'Ambiguity checklist' },
      {
        ru: 'Пример находки: порог запуска видео 5 с при 100 Мбит/с против 10 с при 5 Мбит/с',
        en: 'Real finding: video start threshold 5s at 100 Mbps vs 10s at 5 Mbps',
      },
    ],
  },
  {
    id: 't_clarify',
    kind: 'task',
    lane: 'biz',
    cx: 500,
    cy: 113,
    marker: 'manual',
    label: { ru: 'Уточнение с заказчиком', en: 'Clarify with stakeholder' },
    summary: {
      ru: 'Возвращаюсь к заказчику не с «непонятно», а с конкретным списком вопросов и вариантами решения. Каждый ответ фиксирую как решение с датой и владельцем.',
      en: 'I return to the stakeholder not with "unclear" but with a precise list of questions and options. Each answer is logged as a decision with a date and an owner.',
    },
    artifacts: [
      { ru: 'Протокол встречи и решения', en: 'Meeting notes and decisions' },
      { ru: 'Единый источник истины по спорным порогам', en: 'Single source of truth for disputed thresholds' },
    ],
  },
  {
    id: 't_model',
    kind: 'task',
    lane: 'sa',
    cx: 680,
    cy: 266,
    marker: 'script',
    label: { ru: 'Анализ и модели', en: 'Analysis and models' },
    summary: {
      ru: 'Перевожу текст в модели: контекстная и логическая DFD, ER-модель со связующими таблицами, Use Case и sequence diagram. Модель сразу вскрывает пробелы, которых не видно в тексте.',
      en: 'I translate text into models: context and logical DFD, an ER model with junction tables, use cases and sequence diagrams. A model instantly exposes gaps invisible in prose.',
    },
    artifacts: [
      { ru: 'DFD контекстного и логического уровня', en: 'Context-level and logical DFD' },
      { ru: 'ER-модель: users, homes, rooms, devices, scenarios', en: 'ER model: users, homes, rooms, devices, scenarios' },
      { ru: 'Use Case и sequence diagram', en: 'Use cases and sequence diagram' },
      { ru: 'Словарь данных', en: 'Data dictionary' },
    ],
    cost: { ru: 'Кейс: Stets Home, «Вита», Otium', en: 'Cases: Stets Home, Vita, Otium' },
  },
  {
    id: 't_spec',
    kind: 'task',
    lane: 'sa',
    cx: 870,
    cy: 266,
    marker: 'service',
    label: { ru: 'Постановка задачи', en: 'Write the specification' },
    summary: {
      ru: 'Собираю спецификацию, по которой можно писать код без телепатии: контракт API, форматы, коды ошибок, негативные сценарии, критерии приёмки и трассировка требование → артефакт → проверка.',
      en: 'I assemble a specification you can code against without telepathy: API contract, formats, error codes, negative scenarios, acceptance criteria and traceability requirement → artifact → verification.',
    },
    artifacts: [
      { ru: 'Контракт API: GET /content/list?sortBy=criticsRating', en: 'API contract: GET /content/list?sortBy=criticsRating' },
      { ru: 'Коды ошибок и негативные сценарии', en: 'Error codes and negative scenarios' },
      { ru: 'Критерии приёмки', en: 'Acceptance criteria' },
      { ru: 'Матрица трассировки', en: 'Traceability matrix' },
    ],
    cost: { ru: 'Кейс: Otium — изменение API каталога', en: 'Case: Otium — catalog API change' },
  },
  {
    id: 't_impl',
    kind: 'task',
    lane: 'dev',
    cx: 1060,
    cy: 418,
    marker: 'service',
    label: { ru: 'Реализация', en: 'Implementation' },
    summary: {
      ru: 'Аналитик не исчезает после передачи задачи: отвечаю на вопросы по краевым случаям, синхронизирую изменения контракта и не даю требованиям расползтись по чатам.',
      en: 'The analyst does not disappear after handoff: I answer edge-case questions, keep contract changes in sync and stop requirements from leaking into random chats.',
    },
    artifacts: [
      { ru: 'Ответы по краевым случаям', en: 'Edge-case clarifications' },
      { ru: 'Актуализированный контракт', en: 'Updated contract' },
    ],
  },
  {
    id: 't_test',
    kind: 'task',
    lane: 'qa',
    cx: 1250,
    cy: 546,
    marker: 'user',
    label: { ru: 'Проверка по ПМИ', en: 'Verify against the test plan' },
    summary: {
      ru: 'Проверяю не «работает ли», а «соответствует ли требованию». Тест-кейсы привязаны к идентификаторам требований, поэтому любое расхождение адресно возвращается в разработку.',
      en: 'I verify not "does it work" but "does it match the requirement". Test cases are linked to requirement IDs, so any mismatch is routed straight back to engineering.',
    },
    artifacts: [
      { ru: 'ПМИ: 45 уникальных тест-кейсов', en: 'Test plan: 45 unique test cases' },
      { ru: 'Связка TC → TR', en: 'TC → TR linkage' },
      { ru: 'Список расхождений', en: 'List of mismatches' },
    ],
    cost: { ru: 'Кейс: Stets Home — ПМИ', en: 'Case: Stets Home — test plan' },
  },
  {
    id: 'g2',
    kind: 'gateway',
    lane: 'qa',
    cx: 1420,
    cy: 546,
    label: { ru: 'Соответствует требованиям?', en: 'Matches requirements?' },
    question: { ru: 'Соответствует требованиям?', en: 'Matches requirements?' },
    summary: {
      ru: 'Второй эксклюзивный шлюз. Расхождение — это не всегда баг кода: иногда виновато требование. Здесь я решаю, что чинить: реализацию или спецификацию.',
      en: 'Second exclusive gateway. A mismatch is not always a code bug — sometimes the requirement is at fault. Here I decide what to fix: the implementation or the spec.',
    },
    artifacts: [
      { ru: 'Решение: дефект реализации или дефект требования', en: 'Decision: implementation defect or requirement defect' },
      { ru: 'Обновление матрицы трассировки', en: 'Traceability matrix update' },
    ],
  },
  {
    id: 't_accept',
    kind: 'task',
    lane: 'sa',
    cx: 1420,
    cy: 266,
    marker: 'manual',
    label: { ru: 'Приёмка и метрики', en: 'Acceptance and metrics' },
    summary: {
      ru: 'Показываю заказчику результат в терминах его исходной боли, фиксирую метрики успеха и обновляю документацию — чтобы следующая итерация начиналась не с нуля.',
      en: 'I show the result to the stakeholder in terms of their original pain, capture success metrics and update the documentation so the next iteration does not start from scratch.',
    },
    artifacts: [
      { ru: 'Демо и отчёт о приёмке', en: 'Demo and acceptance report' },
      { ru: 'Метрики успеха', en: 'Success metrics' },
      { ru: 'Обновлённая документация и бэклог улучшений', en: 'Updated documentation and improvement backlog' },
    ],
  },
  {
    id: 'end',
    kind: 'end',
    lane: 'biz',
    cx: 1590,
    cy: 113,
    label: { ru: 'Ценность у пользователя', en: 'Value delivered' },
    summary: {
      ru: 'Процесс закрыт: исходная потребность превратилась в работающую функцию, а не в папку документов. Артефакты остаются как база для следующего цикла.',
      en: 'The process is closed: the initial need became a working feature, not a folder of documents. The artifacts remain as a base for the next cycle.',
    },
    artifacts: [{ ru: 'Работающая функция и трассируемая история решений', en: 'A working feature and a traceable decision history' }],
  },
];

export const flows: BpmnFlow[] = [
  { id: 'f0', from: 'start', to: 't_gather', d: 'M191,113 H222 V266 H252' },
  { id: 'f1', from: 't_gather', to: 'g1', d: 'M408,266 H474' },
  {
    id: 'f2',
    from: 'g1',
    to: 't_clarify',
    d: 'M500,240 V151',
    label: { ru: 'нет', en: 'no' },
    kind: 'loop',
    lx: 512,
    ly: 198,
  },
  {
    id: 'f3',
    from: 't_clarify',
    to: 't_gather',
    d: 'M422,113 H330 V228',
    label: { ru: 'уточнено', en: 'clarified' },
    kind: 'loop',
    lx: 372,
    ly: 104,
  },
  { id: 'f4', from: 'g1', to: 't_model', d: 'M526,266 H602', label: { ru: 'да', en: 'yes' }, lx: 564, ly: 256 },
  { id: 'f5', from: 't_model', to: 't_spec', d: 'M758,266 H792' },
  { id: 'f6', from: 't_spec', to: 't_impl', d: 'M948,266 H1060 V380' },
  { id: 'f7', from: 't_impl', to: 't_test', d: 'M1138,418 H1250 V508' },
  { id: 'f8', from: 't_test', to: 'g2', d: 'M1328,546 H1394' },
  {
    id: 'f9',
    from: 'g2',
    to: 't_impl',
    d: 'M1420,572 V598 H1060 V456',
    label: { ru: 'нет — доработка', en: 'no — rework' },
    kind: 'loop',
    lx: 1240,
    ly: 590,
  },
  {
    id: 'f10',
    from: 'g2',
    to: 't_accept',
    d: 'M1420,520 V304',
    label: { ru: 'да', en: 'yes' },
    lx: 1432,
    ly: 412,
  },
  { id: 'f11', from: 't_accept', to: 'end', d: 'M1498,266 H1540 V113 H1569' },
];

export const dataObjects: BpmnDataObject[] = [
  {
    id: 'd1',
    x: 258,
    y: 186,
    label: { ru: 'Требования · User Stories', en: 'Requirements · user stories' },
    anchor: 'start',
    tx: 286,
    ty: 205,
    attachTo: 't_gather',
  },
  {
    id: 'd2',
    x: 608,
    y: 186,
    label: { ru: 'DFD · ER · Use Case', en: 'DFD · ER · use cases' },
    anchor: 'start',
    tx: 636,
    ty: 205,
    attachTo: 't_model',
  },
  {
    id: 'd3',
    x: 968,
    y: 186,
    label: { ru: 'Спецификация · API', en: 'Specification · API' },
    anchor: 'end',
    tx: 960,
    ty: 205,
    attachTo: 't_spec',
  },
  {
    id: 'd4',
    x: 1128,
    y: 496,
    label: { ru: 'ПМИ · 45 тест-кейсов', en: 'Test plan · 45 cases' },
    anchor: 'end',
    tx: 1120,
    ty: 515,
    attachTo: 't_test',
  },
  {
    id: 'd5',
    x: 1512,
    y: 186,
    label: { ru: 'Отчёт приёмки', en: 'Acceptance report' },
    anchor: 'end',
    tx: 1504,
    ty: 205,
    attachTo: 't_accept',
  },
];

/** A deterministic execution script: the engine walks it segment by segment. */
export type Segment =
  | { type: 'flow'; ref: string; ms: number }
  | { type: 'node'; ref: string; ms: number; decision?: Bi; note?: Bi };

export const script: Segment[] = [
  { type: 'node', ref: 'start', ms: 700, note: { ru: 'создан экземпляр процесса', en: 'process instance created' } },
  { type: 'flow', ref: 'f0', ms: 900 },
  { type: 'node', ref: 't_gather', ms: 1500, note: { ru: 'выявлено 7 требований, 4 открытых вопроса', en: '7 requirements captured, 4 open questions' } },
  { type: 'flow', ref: 'f1', ms: 550 },
  { type: 'node', ref: 'g1', ms: 900, decision: { ru: 'нет — найдено противоречие в порогах', en: 'no — conflicting thresholds found' } },
  { type: 'flow', ref: 'f2', ms: 700 },
  { type: 'node', ref: 't_clarify', ms: 1300, note: { ru: 'заказчик подтвердил единый порог', en: 'stakeholder confirmed a single threshold' } },
  { type: 'flow', ref: 'f3', ms: 900 },
  { type: 'node', ref: 't_gather', ms: 900, note: { ru: 'требования переписаны, идентификаторы уникальны', en: 'requirements rewritten, IDs now unique' } },
  { type: 'flow', ref: 'f1', ms: 550 },
  { type: 'node', ref: 'g1', ms: 800, decision: { ru: 'да — все требования проверяемы', en: 'yes — every requirement is testable' } },
  { type: 'flow', ref: 'f4', ms: 600 },
  { type: 'node', ref: 't_model', ms: 1600, note: { ru: 'DFD и ER согласованы, найден пробел по статистике', en: 'DFD and ER aligned, statistics gap detected' } },
  { type: 'flow', ref: 'f5', ms: 500 },
  { type: 'node', ref: 't_spec', ms: 1500, note: { ru: 'контракт API и критерии приёмки готовы', en: 'API contract and acceptance criteria ready' } },
  { type: 'flow', ref: 'f6', ms: 900 },
  { type: 'node', ref: 't_impl', ms: 1300, note: { ru: 'разработка ведётся по спецификации', en: 'engineering builds against the spec' } },
  { type: 'flow', ref: 'f7', ms: 900 },
  { type: 'node', ref: 't_test', ms: 1400, note: { ru: 'прогон ПМИ: 43 из 45 пройдено', en: 'test run: 43 of 45 passed' } },
  { type: 'flow', ref: 'f8', ms: 550 },
  { type: 'node', ref: 'g2', ms: 900, decision: { ru: 'нет — сортировка без рейтинга ведёт себя иначе', en: 'no — unrated items sort incorrectly' } },
  { type: 'flow', ref: 'f9', ms: 1200 },
  { type: 'node', ref: 't_impl', ms: 1100, note: { ru: 'дефект исправлен, контракт уточнён', en: 'defect fixed, contract refined' } },
  { type: 'flow', ref: 'f7', ms: 900 },
  { type: 'node', ref: 't_test', ms: 1100, note: { ru: 'повторный прогон: 45 из 45 пройдено', en: 're-run: 45 of 45 passed' } },
  { type: 'flow', ref: 'f8', ms: 550 },
  { type: 'node', ref: 'g2', ms: 800, decision: { ru: 'да — соответствует требованиям', en: 'yes — matches the requirements' } },
  { type: 'flow', ref: 'f10', ms: 900 },
  { type: 'node', ref: 't_accept', ms: 1400, note: { ru: 'приёмка пройдена, метрики зафиксированы', en: 'acceptance passed, metrics captured' } },
  { type: 'flow', ref: 'f11', ms: 900 },
  { type: 'node', ref: 'end', ms: 900, note: { ru: 'экземпляр процесса завершён', en: 'process instance completed' } },
];

export const nodeById = new Map(nodes.map(n => [n.id, n]));
export const flowById = new Map(flows.map(f => [f.id, f]));
export const laneById = new Map(lanes.map(l => [l.id, l]));
