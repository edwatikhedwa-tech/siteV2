import { Link } from 'react-router-dom';
import { Network, UserSearch } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-elev/60">
      <div className="container-page py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2 font-bold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-white">
                <Network className="h-4 w-4" />
              </span>
              SA Portfolio
            </Link>
            <p className="mt-3 text-sm text-muted">
              Начинающий системный аналитик. Превращаю пользовательские задачи в понятные
              требования, модели данных, API-описания, прототипы и планы проверки.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            <Link to="/" className="text-muted hover:text-primary">Главная</Link>
            <Link to="/projects" className="text-muted hover:text-primary">Проекты</Link>
            <Link to="/thinking" className="text-muted hover:text-primary">Как я думаю</Link>
            <Link to="/skills" className="text-muted hover:text-primary">Навыки</Link>
            <Link to="/about" className="text-muted hover:text-primary">Обо мне</Link>
            <Link to="/contact" className="text-muted hover:text-primary">Контакты</Link>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted">
            <UserSearch className="h-4 w-4 text-primary" />
            <span>Контакты добавляются перед публикацией</span>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs text-muted">
          Учебные и дипломные проекты. Коммерческий опыт отсутствует. Сайт не претендует на
          представление запущенных продуктов.
        </div>
      </div>
    </footer>
  );
}
