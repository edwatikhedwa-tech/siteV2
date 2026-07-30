import { useEffect, useRef, useState } from 'react';
import {
  CANVAS,
  TASK,
  dataObjects,
  flows,
  lanes,
  nodeById,
  nodes,
  type BpmnNode,
} from '@/data/bpmn';
import { useLang } from '@/context/useLang';

const toneStroke: Record<string, string> = {
  primary: 'rgb(var(--primary))',
  orange: 'rgb(var(--orange))',
  success: 'rgb(var(--success))',
  warning: 'rgb(var(--warning))',
};

function MarkerGlyph({ x, y, kind }: { x: number; y: number; kind: BpmnNode['marker'] }) {
  const common = {
    stroke: 'currentColor',
    strokeWidth: 1.4,
    fill: 'none',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <g transform={`translate(${x},${y})`} className="text-muted">
      {kind === 'user' && (
        <>
          <circle cx={5} cy={3.4} r={2.4} {...common} />
          <path d="M0.6,11 a4.4,3.6 0 0 1 8.8,0" {...common} />
        </>
      )}
      {kind === 'manual' && (
        <>
          <path d="M1,6 v3.4 a2,2 0 0 0 2,2 h4.6 a2,2 0 0 0 2,-2 V4.6" {...common} />
          <path d="M3.4,6 V2.4 M5.8,6 V1.6 M8.2,6 V2.8" {...common} />
        </>
      )}
      {kind === 'service' && (
        <>
          <circle cx={5} cy={5.8} r={2.2} {...common} />
          <path d="M5,0.8 V2.4 M5,9.2 V10.8 M0.8,5.8 H2.4 M7.6,5.8 H9.2 M2,2.8 L3.1,3.9 M6.9,7.7 L8,8.8 M8,2.8 L6.9,3.9 M3.1,7.7 L2,8.8" {...common} />
        </>
      )}
      {kind === 'script' && (
        <>
          <path d="M1.4,1.6 h7.2 v8.8 h-7.2 z" {...common} />
          <path d="M3.2,4 h4.4 M3.2,6.2 h4.4 M3.2,8.4 h2.6" {...common} />
        </>
      )}
    </g>
  );
}

interface Props {
  activeNodeId: string | null;
  activeFlowId: string | null;
  progress: number;
  visitedNodes: string[];
  visitedFlows: string[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  running: boolean;
}

export function BpmnCanvas({
  activeNodeId,
  activeFlowId,
  progress,
  visitedNodes,
  visitedFlows,
  selectedId,
  onSelect,
  running,
}: Props) {
  const { pick, t } = useLang();
  const pathRefs = useRef<Record<string, SVGPathElement | null>>({});
  const [, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  let token: { x: number; y: number } | null = null;
  if (activeFlowId) {
    const el = pathRefs.current[activeFlowId];
    if (el) {
      const len = el.getTotalLength();
      const pt = el.getPointAtLength(len * Math.min(1, Math.max(0, progress)));
      token = { x: pt.x, y: pt.y };
    }
  } else if (activeNodeId) {
    const n = nodeById.get(activeNodeId);
    if (n) token = { x: n.cx, y: n.cy };
  }

  return (
    <div className="relative overflow-hidden rounded-2xl">
      <svg
        viewBox={`0 0 ${CANVAS.w} ${CANVAS.h}`}
        className="block h-auto w-full"
        role="img"
        aria-label={pick({
          ru: 'BPMN-диаграмма процесса работы системного аналитика с анимацией выполнения',
          en: 'BPMN diagram of the system analyst process with execution animation',
        })}
      >
        <defs>
          <pattern id="bpmn-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0 H0 V28" fill="none" stroke="rgb(var(--grid-line))" strokeWidth="1" opacity="0.55" />
          </pattern>
          <marker id="bpmn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="rgb(var(--border-strong))" />
          </marker>
          <marker id="bpmn-arrow-live" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="rgb(var(--primary))" />
          </marker>
          <radialGradient id="token-grad">
            <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity="1" />
            <stop offset="55%" stopColor="rgb(var(--primary))" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity="0" />
          </radialGradient>
          <filter id="node-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x="0" y="0" width={CANVAS.w} height={CANVAS.h} fill="url(#bpmn-grid)" opacity="0.5" />

        {/* pool header */}
        <g>
          <rect x="0" y="0" width={CANVAS.w} height="48" rx="10" fill="rgb(var(--bg-soft) / 0.7)" stroke="rgb(var(--border))" />
          <text x="20" y="30" className="fill-current text-ink" fontSize="15" fontWeight="700">
            {pick({ ru: 'Пул: доставка фичи от потребности до ценности', en: 'Pool: feature delivery from need to value' })}
          </text>
          <text x={CANVAS.w - 20} y="30" textAnchor="end" fontSize="12" fill="rgb(var(--text-muted))" className="mono">
            BPMN 2.0 · sa-process · v1.4
          </text>
        </g>

        {/* lanes */}
        {lanes.map(lane => (
          <g key={lane.id}>
            <rect
              x="0"
              y={lane.y}
              width={CANVAS.w}
              height={lane.h}
              fill={`${toneStroke[lane.tone]}`}
              opacity="0.035"
            />
            <rect
              x="0"
              y={lane.y}
              width={CANVAS.w}
              height={lane.h}
              fill="none"
              stroke="rgb(var(--border))"
            />
            <rect
              x="0"
              y={lane.y}
              width={CANVAS.laneLabelW}
              height={lane.h}
              fill="rgb(var(--bg-soft) / 0.6)"
              stroke="rgb(var(--border))"
            />
            <rect x="0" y={lane.y} width="3" height={lane.h} fill={toneStroke[lane.tone]} opacity="0.7" />
            <text
              transform={`translate(${CANVAS.laneLabelW / 2 + 4},${lane.y + lane.h / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill={toneStroke[lane.tone]}
            >
              {pick(lane.name)}
            </text>
          </g>
        ))}

        {/* sequence flows */}
        {flows.map(f => {
          const done = visitedFlows.includes(f.id);
          const live = activeFlowId === f.id;
          return (
            <g key={f.id}>
              <path
                ref={el => {
                  pathRefs.current[f.id] = el;
                }}
                d={f.d}
                fill="none"
                stroke={live ? 'rgb(var(--primary))' : done ? 'rgb(var(--primary) / 0.45)' : 'rgb(var(--border-strong))'}
                strokeWidth={live ? 2.4 : 1.6}
                strokeDasharray={f.kind === 'loop' ? '7 5' : undefined}
                markerEnd={live || done ? 'url(#bpmn-arrow-live)' : 'url(#bpmn-arrow)'}
                className={live ? 'dash-flow' : undefined}
                style={live ? { filter: 'drop-shadow(0 0 6px rgb(var(--primary) / 0.7))' } : undefined}
              />
              {f.label && f.lx !== undefined && f.ly !== undefined && (
                <g>
                  <text
                    x={f.lx}
                    y={f.ly}
                    fontSize="11"
                    fontWeight="600"
                    fill={live ? 'rgb(var(--primary))' : 'rgb(var(--text-muted))'}
                    textAnchor={f.id === 'f9' || f.id === 'f3' ? 'middle' : 'start'}
                  >
                    {pick(f.label)}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* data objects */}
        {dataObjects.map(d => {
          const attached = nodeById.get(d.attachTo);
          const lit = attached ? visitedNodes.includes(attached.id) : false;
          const color = lit ? 'rgb(var(--primary))' : 'rgb(var(--border-strong))';
          return (
            <g key={d.id} opacity={lit ? 1 : 0.55} style={{ transition: 'opacity 0.5s ease' }}>
              <path
                d={`M${d.x},${d.y} h14 l6,6 v18 h-20 z`}
                fill="rgb(var(--card))"
                stroke={color}
                strokeWidth="1.3"
              />
              <path d={`M${d.x + 14},${d.y} v6 h6`} fill="none" stroke={color} strokeWidth="1.3" />
              <text
                x={d.tx}
                y={d.ty}
                fontSize="10"
                textAnchor={d.anchor}
                fill={lit ? 'rgb(var(--primary))' : 'rgb(var(--text-muted))'}
                fontWeight="600"
              >
                {pick(d.label)}
              </text>
              {attached && (
                <path
                  d={`M${d.x + 10},${d.y + 24} V${attached.cy - TASK.h / 2}`}
                  stroke={color}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  fill="none"
                />
              )}
            </g>
          );
        })}

        {/* nodes */}
        {nodes.map(n => {
          const done = visitedNodes.includes(n.id);
          const live = activeNodeId === n.id;
          const selected = selectedId === n.id;
          const stroke = live
            ? 'rgb(var(--primary))'
            : selected
              ? 'rgb(var(--orange))'
              : done
                ? 'rgb(var(--primary) / 0.5)'
                : 'rgb(var(--border-strong))';

          if (n.kind === 'start' || n.kind === 'end') {
            const r = 21;
            return (
              <g
                key={n.id}
                onClick={() => onSelect(n.id)}
                className="cursor-pointer"
                style={{ filter: live ? 'drop-shadow(0 0 14px rgb(var(--primary) / 0.65))' : undefined }}
              >
                <circle
                  cx={n.cx}
                  cy={n.cy}
                  r={r}
                  fill="rgb(var(--card))"
                  stroke={stroke}
                  strokeWidth={n.kind === 'end' ? 4 : 2}
                  style={{ transition: 'stroke 0.35s ease' }}
                />
                {n.kind === 'start' ? (
                  <path
                    d={`M${n.cx - 5},${n.cy - 6} L${n.cx + 7},${n.cy} L${n.cx - 5},${n.cy + 6} z`}
                    fill={done || live ? 'rgb(var(--primary))' : 'rgb(var(--text-muted))'}
                  />
                ) : (
                  <circle cx={n.cx} cy={n.cy} r="6.5" fill={done || live ? 'rgb(var(--success))' : 'rgb(var(--text-muted))'} />
                )}
                <text
                  x={n.cx}
                  y={n.cy + 38}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill={live ? 'rgb(var(--primary))' : 'rgb(var(--text))'}
                >
                  {pick(n.label)}
                </text>
              </g>
            );
          }

          if (n.kind === 'gateway') {
            const h = 26;
            const labelRight = n.id === 'g2';
            return (
              <g
                key={n.id}
                onClick={() => onSelect(n.id)}
                className="cursor-pointer"
                style={{ filter: live ? 'drop-shadow(0 0 14px rgb(var(--warning) / 0.6))' : undefined }}
              >
                <polygon
                  points={`${n.cx},${n.cy - h} ${n.cx + h},${n.cy} ${n.cx},${n.cy + h} ${n.cx - h},${n.cy}`}
                  fill="rgb(var(--card))"
                  stroke={live ? 'rgb(var(--warning))' : stroke}
                  strokeWidth="2"
                  style={{ transition: 'stroke 0.35s ease' }}
                />
                <path
                  d={`M${n.cx - 7},${n.cy - 7} L${n.cx + 7},${n.cy + 7} M${n.cx + 7},${n.cy - 7} L${n.cx - 7},${n.cy + 7}`}
                  stroke={live || done ? 'rgb(var(--warning))' : 'rgb(var(--text-muted))'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <text
                  x={labelRight ? n.cx + 36 : n.cx}
                  y={labelRight ? n.cy + 4 : n.cy + 44}
                  textAnchor={labelRight ? 'start' : 'middle'}
                  fontSize="11"
                  fontWeight="600"
                  fill={live ? 'rgb(var(--warning))' : 'rgb(var(--text-muted))'}
                >
                  {pick(n.label)}
                </text>
              </g>
            );
          }

          return (
            <g
              key={n.id}
              onClick={() => onSelect(n.id)}
              className="cursor-pointer"
              style={{ filter: live ? 'drop-shadow(0 0 16px rgb(var(--primary) / 0.55))' : undefined }}
            >
              <rect
                x={n.cx - TASK.w / 2}
                y={n.cy - TASK.h / 2}
                width={TASK.w}
                height={TASK.h}
                rx="12"
                fill={live ? 'rgb(var(--primary) / 0.14)' : 'rgb(var(--card) / 0.92)'}
                stroke={stroke}
                strokeWidth={live || selected ? 2.2 : 1.5}
                style={{ transition: 'fill 0.35s ease, stroke 0.35s ease' }}
              />
              <MarkerGlyph x={n.cx - TASK.w / 2 + 9} y={n.cy - TASK.h / 2 + 8} kind={n.marker} />
              <foreignObject
                x={n.cx - TASK.w / 2 + 8}
                y={n.cy - TASK.h / 2 + 20}
                width={TASK.w - 16}
                height={TASK.h - 26}
              >
                <div className="flex h-full w-full items-center justify-center px-1 text-center">
                  <span className="text-[12.5px] font-semibold leading-tight text-ink">{pick(n.label)}</span>
                </div>
              </foreignObject>
              {live && running && (
                <rect
                  x={n.cx - TASK.w / 2}
                  y={n.cy + TASK.h / 2 - 4}
                  width={TASK.w * Math.min(1, progress)}
                  height="4"
                  rx="2"
                  fill="rgb(var(--primary))"
                />
              )}
            </g>
          );
        })}

        {/* token */}
        {token && (
          <g style={{ transition: activeFlowId ? 'none' : 'transform 0.3s ease' }}>
            <circle cx={token.x} cy={token.y} r="22" fill="url(#token-grad)" opacity="0.75" />
            <circle
              cx={token.x}
              cy={token.y}
              r="8"
              fill="rgb(var(--primary))"
              stroke="rgb(var(--bg))"
              strokeWidth="2"
              filter="url(#node-glow)"
            />
            {running && <circle cx={token.x} cy={token.y} r="13" fill="none" stroke="rgb(var(--primary))" strokeWidth="1.5" className="pulse-node" opacity="0.7" />}
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute bottom-2 right-3 hidden text-[10px] text-muted lg:block mono">
        {t('bpmn.hint')}
      </div>
    </div>
  );
}
