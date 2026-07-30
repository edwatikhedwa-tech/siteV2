import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play, Pause, RotateCcw, SkipForward, Gauge, Activity,
  CircleDot, Diamond, Square, FileText, RefreshCw, Repeat,
} from 'lucide-react';
import { useProcessEngine } from '@/components/bpmn/useProcessEngine';
import { BpmnCanvas } from '@/components/bpmn/BpmnCanvas';
import { nodeById, script } from '@/data/bpmn';
import { useLang } from '@/context/useLang';

const speeds = [0.5, 1, 2];

const legend = [
  { icon: CircleDot, key: 'bpmn.legend.start' },
  { icon: Square, key: 'bpmn.legend.task' },
  { icon: Diamond, key: 'bpmn.legend.gateway' },
  { icon: FileText, key: 'bpmn.legend.data' },
  { icon: Repeat, key: 'bpmn.legend.loop' },
];

export function BpmnProcess() {
  const { t, pick } = useLang();
  const [speed, setSpeed] = useState(1);
  const engine = useProcessEngine(speed);
  const [selected, setSelected] = useState<string | null>('t_gather');
  const [userPicked, setUserPicked] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const autoStarted = useRef(false);

  /* autoplay once the diagram enters the viewport */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting && !autoStarted.current) {
            autoStarted.current = true;
            engine.play();
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* follow the running token with the inspector unless the user picked a node */
  useEffect(() => {
    if (!userPicked && engine.activeNodeId) setSelected(engine.activeNodeId);
  }, [engine.activeNodeId, userPicked]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [engine.log.length]);

  const node = selected ? nodeById.get(selected) : undefined;
  const percent = Math.round(((engine.index + engine.progress) / script.length) * 100);
  const statusKey = `bpmn.state.${engine.status}`;
  const elapsed = useMemo(() => {
    const s = Math.floor(engine.elapsed / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, [engine.elapsed]);

  const statusTone =
    engine.status === 'running'
      ? 'text-primary'
      : engine.status === 'done'
        ? 'text-success'
        : engine.status === 'paused'
          ? 'text-orange'
          : 'text-muted';

  return (
    <div ref={rootRef} className="card relative overflow-hidden rounded-2xl p-3 sm:p-4">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-primary/10 blur-[90px]" />

      {/* controls bar */}
      <div className="relative mb-4 flex flex-wrap items-center gap-2">
        <button onClick={engine.toggle} className="btn-primary !px-4 !py-2.5 !text-xs">
          {engine.status === 'running' ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {engine.status === 'running' ? t('bpmn.pause') : t('bpmn.run')}
        </button>
        <button onClick={engine.step} className="btn-ghost !px-3.5 !py-2.5 !text-xs">
          <SkipForward className="h-4 w-4" /> {t('bpmn.step')}
        </button>
        <button
          onClick={() => {
            engine.reset();
            setUserPicked(false);
          }}
          className="btn-ghost !px-3.5 !py-2.5 !text-xs"
        >
          <RotateCcw className="h-4 w-4" /> {t('bpmn.reset')}
        </button>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1.5 text-xs text-muted sm:flex">
            <Gauge className="h-3.5 w-3.5" /> {t('bpmn.speed')}
          </span>
          <div className="flex rounded-lg border border-strong p-0.5">
            {speeds.map(s => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                className={`mono rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  speed === s ? 'bg-primary/15 text-primary' : 'text-muted hover:text-ink'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* status strip */}
      <div className="relative mb-4 grid gap-2 sm:grid-cols-4">
        {[
          { label: t('bpmn.state'), value: t(statusKey), tone: statusTone, icon: Activity },
          { label: t('bpmn.progress'), value: `${percent}%`, tone: 'text-ink', icon: Gauge },
          { label: t('bpmn.loops'), value: String(engine.loops), tone: 'text-orange', icon: RefreshCw },
          { label: t('bpmn.elapsed'), value: elapsed, tone: 'text-ink', icon: CircleDot },
        ].map(s => (
          <div key={s.label} className="flex items-center gap-2.5 rounded-xl border border-border bg-bg-soft/50 px-3 py-2">
            <s.icon className="h-3.5 w-3.5 text-muted" />
            <div className="min-w-0">
              <div className="truncate text-[10px] uppercase tracking-wide text-muted">{s.label}</div>
              <div className={`mono truncate text-sm font-semibold ${s.tone}`}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mb-4 h-1 overflow-hidden rounded-full bg-bg-soft">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-150 ease-linear glow-line"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="relative grid gap-4">
        <div className="min-w-0">
          <BpmnCanvas
            activeNodeId={engine.activeNodeId}
            activeFlowId={engine.activeFlowId}
            progress={engine.progress}
            visitedNodes={engine.visitedNodes}
            visitedFlows={engine.visitedFlows}
            selectedId={selected}
            onSelect={id => {
              setSelected(id);
              setUserPicked(true);
            }}
            running={engine.status === 'running'}
          />

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">{t('bpmn.legend')}</span>
            {legend.map(l => (
              <span key={l.key} className="flex items-center gap-1.5 text-[11px] text-muted">
                <l.icon className="h-3.5 w-3.5 text-primary" /> {t(l.key)}
              </span>
            ))}
          </div>
        </div>

        {/* side panel */}
        <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]">
          {/* inspector */}
          <div className="rounded-2xl border border-border bg-bg-soft/40 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-primary">
              {t('bpmn.current')}
            </div>
            {node ? (
              <>
                <h3 className="mt-1.5 text-base font-bold leading-snug">{pick(node.label)}</h3>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <span className="chip !py-0.5 !text-[10px]">{t(`bpmn.type.${node.kind}`)}</span>
                  <span className="chip !py-0.5 !text-[10px]">{t('bpmn.role')}: {node.lane.toUpperCase()}</span>
                </div>
                {node.summary && <p className="mt-3 text-xs leading-relaxed text-muted">{pick(node.summary)}</p>}
                {node.artifacts && (
                  <div className="mt-3">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                      {t('bpmn.artifacts')}
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {node.artifacts.map(a => (
                        <li key={pick(a)} className="flex gap-2 text-xs">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{pick(a)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {node.cost && (
                  <div className="mono mt-3 rounded-lg border border-border bg-card/60 px-2.5 py-1.5 text-[10px] text-orange">
                    {pick(node.cost)}
                  </div>
                )}
              </>
            ) : (
              <p className="mt-2 text-xs text-muted">{t('bpmn.hint')}</p>
            )}
          </div>

          {/* execution log */}
          <div className="flex min-h-0 flex-col rounded-2xl border border-border bg-card/60 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">{t('bpmn.log')}</span>
              <span className={`mono text-[10px] ${statusTone}`}>{t(statusKey)}</span>
            </div>
            <div ref={logRef} className="mono max-h-56 min-h-[9rem] space-y-1.5 overflow-y-auto pr-1 text-[10.5px] leading-relaxed">
              {engine.log.length === 0 && <p className="text-muted">{t('bpmn.log.empty')}</p>}
              {engine.log.map(e => (
                <div key={e.key} className="flex gap-2">
                  <span className="shrink-0 text-muted">{String(e.index).padStart(2, '0')}</span>
                  <span
                    className={
                      e.tone === 'warning'
                        ? 'text-orange'
                        : e.tone === 'success'
                          ? 'text-success'
                          : e.tone === 'primary'
                            ? 'text-primary'
                            : 'text-muted'
                    }
                  >
                    {e.kind === 'flow' ? '→' : '▣'} {pick(e.title)}
                    {e.detail && <span className="text-muted"> · {pick(e.detail)}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
