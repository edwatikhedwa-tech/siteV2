import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] items-center justify-center py-20 text-center">
      <Reveal>
        <SearchX className="mx-auto h-10 w-10 text-primary" />
        <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-muted">404</p>
        <h1 className="mt-2 text-3xl font-bold">Страница не найдена</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Возможно, ссылка устарела или такой проект ещё не добавлен в портфолио.
        </p>
        <Link to="/projects" className="btn-primary mt-7">
          <ArrowLeft className="h-4 w-4" /> К проектам
        </Link>
      </Reveal>
    </div>
  );
}
