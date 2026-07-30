import { Link } from 'react-router-dom';
import { Mail, Send, Download, UserSearch, MessageSquare } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const contacts = [
  { icon: UserSearch, label: 'Имя и фамилия', value: 'Добавить перед публикацией' },
  { icon: Mail, label: 'Email', value: 'Добавить перед публикацией' },
  { icon: Send, label: 'Telegram', value: 'Добавить перед публикацией' },
  { icon: Download, label: 'Резюме', value: 'Добавить PDF или рабочую ссылку' },
];

export function ContactPage() {
  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <MessageSquare className="h-4 w-4" /> Контакты
          </div>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Готов обсудить <span className="gradient-text">аналитическую задачу</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Открыт к позициям Junior System Analyst, стажировкам, командным pet-проектам и профессиональному общению.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {contacts.map(c => (
                <div
                  key={c.label}
                  className="card flex items-center gap-3 rounded-xl p-4"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs text-muted">{c.label}</div>
                    <div className="text-sm font-semibold">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card relative overflow-hidden rounded-2xl p-6">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/15 blur-[60px]" />
              <h2 className="relative text-lg font-semibold">Что нужно заполнить</h2>
              <ul className="relative mt-4 space-y-2.5 text-sm text-muted">
                <li className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" /> Имя и рабочий email</li>
                <li className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" /> Telegram или другой удобный канал</li>
                <li className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" /> Ссылка на актуальное резюме</li>
              </ul>
              <p className="relative mt-6 text-sm text-muted">
                Я оставил здесь только безопасные заглушки, чтобы сайт не содержал чужих или вымышленных контактов.
              </p>
              <Link to="/projects" className="btn-primary relative mt-6">
                Посмотреть проекты
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-10 text-center text-xs text-muted">
            Перед публикацией замените заглушки реальными данными и добавьте рабочую ссылку на резюме.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
