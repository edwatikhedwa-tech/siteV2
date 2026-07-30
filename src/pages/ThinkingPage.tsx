import { Reveal } from '@/components/Reveal';
import { ThinkingBlock } from '@/components/ThinkingBlock';
import { Brain } from 'lucide-react';

export function ThinkingPage() {
  return (
    <div className="pb-20 pt-28">
      <div className="container-page">
        <Reveal>
          <div className="flex items-center gap-2 text-sm font-semibold text-accent">
            <Brain className="h-4 w-4" /> Режим «Как я думаю»
          </div>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Аналитический путь — <span className="gradient-text">от задачи до выводов</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Семь этапов, через которые я прохожу в каждом проекте. На каждом этапе — реальные примеры
            из учебных и дипломных работ.
          </p>
        </Reveal>

        <div className="mt-12">
          <ThinkingBlock />
        </div>
      </div>
    </div>
  );
}
