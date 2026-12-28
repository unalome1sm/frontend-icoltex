'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { salesByDay, topFabrics } from '../mockData';

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function SalesAreaChart() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const { linePath, areaPath, points, maxY } = useMemo(() => {
    const width = 640;
    const height = 220;
    const padX = 8;
    const padY = 16;
    const max = Math.max(...salesByDay.map((d) => d.value), 1);
    const yMax = Math.ceil(max / 1_000_000) * 1_000_000 || 3_000_000;

    const pts = salesByDay.map((d, i) => {
      const x =
        padX + (i / Math.max(salesByDay.length - 1, 1)) * (width - padX * 2);
      const y = height - padY - (d.value / yMax) * (height - padY * 2);
      return { x, y, ...d };
    });

    const line = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${height - padY} L ${pts[0].x.toFixed(1)} ${height - padY} Z`;

    return { linePath: line, areaPath: area, points: pts, maxY: yMax };
  }, []);

  const ticks = [0, maxY / 3, (maxY * 2) / 3, maxY];

  return (
    <div className="relative">
      <svg
        viewBox="0 0 640 220"
        className="h-56 w-full"
        role="img"
        aria-label="Ventas por día"
      >
        {ticks.map((t) => {
          const y = 204 - (t / maxY) * 188;
          return (
            <g key={t}>
              <line
                x1="8"
                x2="632"
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x="8"
                y={y - 4}
                className="fill-slate-400"
                style={{ fontSize: 10 }}
              >
                {t === 0 ? '$0' : `$${(t / 1_000_000).toFixed(0)} M`}
              </text>
            </g>
          );
        })}
        <path d={areaPath} fill="var(--color-brand)" fillOpacity="0.12" />
        <path
          d={linePath}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <circle
            key={p.label}
            cx={p.x}
            cy={p.y}
            r={hoverIndex === i ? 5 : 3}
            fill="var(--color-brand)"
            className="cursor-pointer"
            onMouseEnter={() => setHoverIndex(i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}
        {points.map((p, i) => (
          <rect
            key={`hit-${p.label}`}
            x={p.x - 16}
            y={0}
            width={32}
            height={220}
            fill="transparent"
            onMouseEnter={() => setHoverIndex(i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}
      </svg>
      {hoverIndex != null && points[hoverIndex] && (
        <div
          className="pointer-events-none absolute top-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm"
          style={{
            left: `clamp(0px, ${(points[hoverIndex].x / 640) * 100}% - 60px, calc(100% - 140px))`,
          }}
        >
          <p className="font-medium text-slate-900">{points[hoverIndex].label}</p>
          <p className="text-brand">{formatPesos(points[hoverIndex].value)}</p>
        </div>
      )}
      <div className="mt-1 flex justify-between px-1 text-[10px] text-slate-400">
        <span>{salesByDay[0]?.shortLabel}</span>
        <span>{salesByDay[Math.floor(salesByDay.length / 2)]?.shortLabel}</span>
        <span>{salesByDay[salesByDay.length - 1]?.shortLabel}</span>
      </div>
    </div>
  );
}

function TopFabricsChart() {
  const max = Math.max(...topFabrics.map((f) => f.meters), 1);

  return (
    <ul className="space-y-3">
      {topFabrics.map((fabric) => (
        <li key={fabric.name}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">{fabric.name}</span>
            <span className="tabular-nums text-slate-500">{fabric.meters} m</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${(fabric.meters / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ChartsRow() {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <section className="rounded-xl border border-slate-200 bg-white p-4 xl:col-span-2">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Ventas por día</h2>
          <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
            Ver ventas
          </Link>
        </div>
        <SalesAreaChart />
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">Telas más vendidas</h2>
          <Link href="/admin/ventas" className="text-xs font-medium text-brand hover:underline">
            Ver todos
          </Link>
        </div>
        <TopFabricsChart />
      </section>
    </div>
  );
}
