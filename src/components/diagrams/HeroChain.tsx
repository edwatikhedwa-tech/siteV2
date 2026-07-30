import { useEffect, useRef, useState } from 'react';

const nodes = ['Задача', 'Вопросы', 'Требования', 'Модель', 'Решение', 'Проверка'];

export function HeroChain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setMouse({ x: (e.clientX - r.left - r.width / 2) / r.width, y: (e.clientY - r.top - r.height / 2) / r.height });
    };
    el.addEventListener('mousemove', handler);
    return () => el.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 200" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="chainGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(var(--primary))" />
            <stop offset="50%" stopColor="rgb(var(--accent))" />
            <stop offset="100%" stopColor="rgb(var(--orange))" />
          </linearGradient>
        </defs>
        {nodes.slice(0, -1).map((_, i) => {
          const x1 = 70 + i * 130;
          const x2 = 70 + (i + 1) * 130;
          return (
            <line
              key={i}
              x1={x1 + 40}
              y1={100}
              x2={x2 - 40}
              y2={100}
              stroke="url(#chainGrad)"
              strokeWidth="2"
              className="dash-flow"
              opacity="0.7"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-between gap-1 px-2 sm:gap-2 sm:px-6">
        {nodes.map((n, i) => (
          <div
            key={n}
            className="pulse-node flex flex-col items-center gap-2"
            style={{
              transform: `translate(${mouse.x * (8 - i) * 1.5}px, ${mouse.y * (8 - i) * 1.5}px)`,
              transition: 'transform 0.3s ease',
            }}
          >
            <div
              className="grid h-12 w-12 place-items-center rounded-full border-2 text-xs font-bold sm:h-14 sm:w-14 sm:text-sm"
              style={{
                borderColor: i % 3 === 0 ? 'rgb(var(--primary))' : i % 3 === 1 ? 'rgb(var(--accent))' : 'rgb(var(--orange))',
                background: `rgb(var(--bg-elev))`,
                boxShadow: `0 0 16px -2px ${i % 3 === 0 ? 'rgb(var(--primary) / 0.4)' : i % 3 === 1 ? 'rgb(var(--accent) / 0.4)' : 'rgb(var(--orange) / 0.4)'}`,
              }}
            >
              {i + 1}
            </div>
            <span className="text-center text-[10px] font-medium text-muted sm:text-xs">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
