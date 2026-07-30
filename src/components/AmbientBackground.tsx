import { useEffect, useRef } from 'react';

/**
 * Fixed, non-interactive backdrop: soft aurora blobs, an engineering grid and a
 * cursor-following spotlight. Everything is CSS-driven so it stays cheap.
 */
export function AmbientBackground() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = spotRef.current;
        if (el) {
          el.style.setProperty('--mx', `${e.clientX}px`);
          el.style.setProperty('--my', `${e.clientY}px`);
          el.style.opacity = '1';
        }
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.35]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <div className="aurora aurora-c" />
      <div className="noise-layer absolute inset-0" />
      <div
        ref={spotRef}
        className="spotlight absolute inset-0 opacity-0 transition-opacity duration-700"
      />
    </div>
  );
}
