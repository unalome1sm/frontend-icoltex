'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { fetchDashboardSalesByDay, type DashboardSalesDay } from '../dashboardApi';

const HEIGHT = 224;
const PAD_X = 8;
const PAD_Y = 16;

function formatPesos(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatAxis(value: number) {
  if (value === 0) return '$0';
  const compact = (n: number) =>
    new Intl.NumberFormat('es-CO', { maximumFractionDigits: 1 }).format(n);
  if (value >= 1_000_000) return `$${compact(value / 1_000_000)} M`;
  if (value >= 1_000) return `$${compact(value / 1_000)} mil`;
  return `$${compact(value)}`;
}

function formatDay(date: string, long: boolean) {
  const label = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'UTC',
    weekday: long ? 'long' : 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${date}T00:00:00Z`));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function niceMax(max: number) {
  const rawStep = max / 3;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const step = [1, 2, 2.5, 5, 10].find((s) => s * magnitude >= rawStep) ?? 10;
  return step * magnitude * 3;
}

function SalesAreaChart({ days }: { days: DashboardSalesDay[] }) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [width, setWidth] = useState(640);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { linePath, areaPath, points, maxY } = useMemo(() => {
    const yMax = niceMax(Math.max(...days.map((d) => d.sales), 1));
    const pts = days.map((d, i) => ({
      ...d,
      x: PAD_X + (i / Math.max(days.length - 1, 1)) * (width - PAD_X * 2),
      y: HEIGHT - PAD_Y - (d.sales / yMax) * (HEIGHT - PAD_Y * 2),
    }));
    const line = pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const area = `${line} L ${pts[pts.length - 1].x.toFixed(1)} ${HEIGHT - PAD_Y} L ${pts[0].x.toFixed(1)} ${HEIGHT - PAD_Y} Z`;
    return { linePath: line, areaPath: area, points: pts, maxY: yMax };
  }, [days, width]);
  const ticks = [0, maxY / 3, (maxY * 2) / 3, maxY];
  const hitWidth = (width - PAD_X * 2) / Math.max(points.length - 1, 1);
  const dense = points.length > 31;
  const hovered = hoverIndex != null ? points[hoverIndex] : undefined;

  return (
    <div ref={containerRef} className="relative">
      <svg viewBox={`0 0 ${width} ${HEIGHT}`} className="h-56 w-full" role="img" aria-label="Ventas por día">
        {ticks.map((t) => {
          const y = HEIGHT - PAD_Y - (t / maxY) * (HEIGHT - PAD_Y * 2);
          return (
            <g key={t}>
              <line x1={PAD_X} x2={width - PAD_X} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x={PAD_X} y={y - 4} className="fill-slate-400" style={{ fontSize: 10 }}>
                {formatAxis(t)}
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
        {points.map((p, i) =>
          hoverIndex === i || !dense || p.sales > 0 ? (
            <circle
              key={p.date}
              cx={p.x}
              cy={p.y}
              r={hoverIndex === i ? 5 : dense ? 2 : 3}
              fill="var(--color-brand)"
            />
          ) : null
        )}
        {points.map((p, i) => (
          <rect
            key={`hit-${p.date}`}
            x={p.x - hitWidth / 2}
            y={0}
            width={hitWidth}
            height={HEIGHT}
            fill="transparent"
            onMouseEnter={() => setHoverIndex(i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}
      </svg>
      {hovered && (
        <div
          className="pointer-events-none absolute top-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm"
          style={{
            left: `clamp(0px, ${(hovered.x / width) * 100}% - 70px, calc(100% - 160px))`,
          }}
        >
          <p className="font-medium text-slate-900">{formatDay(hovered.date, true)}</p>
          <p className="text-brand">{formatPesos(hovered.sales)}</p>
          <p className="text-slate-500">
            {hovered.orders} {hovered.orders === 1 ? 'pedido' : 'pedidos'}
          </p>
        </div>
      )}
      <div className="mt-1 flex justify-between px-1 text-[10px] text-slate-400">
        <span>{formatDay(days[0].date, false)}</span>
        <span>{formatDay(days[Math.floor(days.length / 2)].date, false)}</span>
        <span>{formatDay(days[days.length - 1].date, false)}</span>
      </div>
    </div>
  );
}

type SalesState = { period: string; days: DashboardSalesDay[]; error: string };

export function SalesByDayChart({ period }: { period: string }) {
  const [state, setState] = useState<SalesState | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchDashboardSalesByDay(period)
      .then((data) => {
        if (!cancelled) setState({ period, days: data.days, error: '' });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            period,
            days: [],
            error: err instanceof Error ? err.message : 'Error al cargar las ventas por día',
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [period]);

  const current = state?.period === period ? state : null;

  if (!current) {
    return <div className="h-60 animate-pulse rounded-lg bg-slate-100" aria-hidden />;
  }
  if (current.error) {
    return (
      <p role="alert" className="flex h-60 items-center justify-center text-sm text-red-600">
        {current.error}
      </p>
    );
  }
  if (!current.days.some((d) => d.orders > 0)) {
    return (
      <p className="flex h-60 items-center justify-center text-sm text-slate-500">
        No hay ventas en este periodo.
      </p>
    );
  }
  return <SalesAreaChart key={period} days={current.days} />;
}
