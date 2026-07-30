import { useCallback, useEffect, useRef, useState } from 'react';
import { flowById, nodeById, script, type Segment } from '@/data/bpmn';
import type { Bi } from '@/i18n/dict';

export type EngineStatus = 'idle' | 'running' | 'paused' | 'done';

export interface LogEntry {
  key: number;
  index: number;
  kind: 'start' | 'task' | 'gateway' | 'end' | 'flow';
  title: Bi;
  detail?: Bi;
  tone: 'primary' | 'warning' | 'success' | 'muted';
}

interface EngineState {
  status: EngineStatus;
  index: number;
  progress: number;
  log: LogEntry[];
  visitedNodes: string[];
  visitedFlows: string[];
  loops: number;
  elapsed: number;
}

const initial: EngineState = {
  status: 'idle',
  index: 0,
  progress: 0,
  log: [],
  visitedNodes: [],
  visitedFlows: [],
  loops: 0,
  elapsed: 0,
};

function entryFor(seg: Segment, index: number, key: number): LogEntry {
  if (seg.type === 'node') {
    const node = nodeById.get(seg.ref)!;
    const tone: LogEntry['tone'] =
      node.kind === 'gateway' ? 'warning' : node.kind === 'end' ? 'success' : 'primary';
    return {
      key,
      index,
      kind: node.kind,
      title: node.label,
      detail: seg.decision ?? seg.note,
      tone,
    };
  }
  const flow = flowById.get(seg.ref)!;
  const from = nodeById.get(flow.from)!;
  const to = nodeById.get(flow.to)!;
  return {
    key,
    index,
    kind: 'flow',
    title: {
      ru: `${from.label.ru} → ${to.label.ru}`,
      en: `${from.label.en} → ${to.label.en}`,
    },
    detail: flow.label,
    tone: flow.kind === 'loop' ? 'warning' : 'muted',
  };
}

export function useProcessEngine(speed: number) {
  const [state, setState] = useState<EngineState>(initial);
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);
  const acc = useRef(0);
  const keyRef = useRef(0);
  const speedRef = useRef(speed);
  speedRef.current = speed;

  const commit = useCallback((index: number) => {
    const seg = script[index];
    keyRef.current += 1;
    const entry = entryFor(seg, index, keyRef.current);
    setState(s => {
      const isLoop = seg.type === 'flow' && flowById.get(seg.ref)?.kind === 'loop';
      const nextIndex = index + 1;
      const done = nextIndex >= script.length;
      return {
        ...s,
        index: done ? index : nextIndex,
        progress: done ? 1 : 0,
        status: done ? 'done' : s.status,
        log: [...s.log, entry].slice(-40),
        visitedNodes:
          seg.type === 'node' && !s.visitedNodes.includes(seg.ref)
            ? [...s.visitedNodes, seg.ref]
            : s.visitedNodes,
        visitedFlows:
          seg.type === 'flow' && !s.visitedFlows.includes(seg.ref)
            ? [...s.visitedFlows, seg.ref]
            : s.visitedFlows,
        loops: isLoop && seg.ref === 'f9' ? s.loops + 1 : s.loops,
      };
    });
    return index + 1 >= script.length;
  }, []);

  const stop = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
    last.current = null;
  }, []);

  useEffect(() => {
    if (state.status !== 'running') {
      stop();
      return;
    }
    const tick = (now: number) => {
      if (last.current === null) last.current = now;
      const dt = Math.min(now - last.current, 60);
      last.current = now;
      acc.current += dt * speedRef.current;

      setState(s => {
        if (s.status !== 'running') return s;
        const seg = script[s.index];
        const dur = seg.ms;
        const p = Math.min(1, s.progress + (dt * speedRef.current) / dur);
        return { ...s, progress: p, elapsed: s.elapsed + dt * speedRef.current };
      });

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return stop;
  }, [state.status, stop]);

  /* advance when a segment finishes */
  useEffect(() => {
    if (state.status === 'running' && state.progress >= 1) {
      commit(state.index);
    }
  }, [state.progress, state.status, state.index, commit]);

  const play = useCallback(() => {
    setState(s =>
      s.status === 'done'
        ? { ...initial, status: 'running' }
        : { ...s, status: 'running' },
    );
  }, []);

  const pause = useCallback(() => setState(s => ({ ...s, status: 'paused' })), []);

  const toggle = useCallback(() => {
    setState(s => {
      if (s.status === 'running') return { ...s, status: 'paused' };
      if (s.status === 'done') return { ...initial, status: 'running' };
      return { ...s, status: 'running' };
    });
  }, []);

  const reset = useCallback(() => {
    stop();
    acc.current = 0;
    setState({ ...initial });
  }, [stop]);

  const step = useCallback(() => {
    setState(s => (s.status === 'running' ? { ...s, status: 'paused' } : s));
    commit(state.index);
  }, [commit, state.index]);

  const seg = script[state.index];
  const isFlow = seg.type === 'flow';
  const activeNodeId = !isFlow ? seg.ref : null;
  const activeFlowId = isFlow ? seg.ref : null;

  return {
    ...state,
    total: script.length,
    segment: seg,
    activeNodeId: state.status === 'idle' ? null : activeNodeId,
    activeFlowId: state.status === 'idle' ? null : activeFlowId,
    tokenProgress: state.progress,
    play,
    pause,
    toggle,
    reset,
    step,
  };
}
