'use client';

import type { AccountUiStatus } from '../accountApi';

const STEPS = [
  { id: 'received', label: 'Pedido recibido' },
  { id: 'paid', label: 'Pago confirmado' },
  { id: 'preparing', label: 'Preparando' },
  { id: 'shipped', label: 'En camino' },
  { id: 'delivered', label: 'Entregado' },
] as const;

function currentStepIndex(status: AccountUiStatus): number {
  if (status === 'pending_payment' || status === 'canceled') return 0;
  if (status === 'to_prepare' || status === 'ready_to_ship') return 2;
  if (status === 'shipped') return 3;
  if (status === 'delivered') return 4;
  return 1;
}

export function OrderStatusStepper({ status }: { status: AccountUiStatus }) {
  if (status === 'pending_payment' || status === 'canceled') return null;

  const current = currentStepIndex(status);

  return (
    <ol className="grid grid-cols-5 gap-2">
      {STEPS.map((step, index) => {
        const done = index <= current;
        const active = index === current;
        return (
          <li key={step.id} className="flex flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span
                className={`h-0.5 flex-1 ${index === 0 ? 'bg-transparent' : done ? 'bg-slate-900' : 'bg-slate-200'}`}
              />
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                  done ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500'
                } ${active ? 'ring-2 ring-brand/40' : ''}`}
              >
                {index + 1}
              </span>
              <span
                className={`h-0.5 flex-1 ${
                  index === STEPS.length - 1 ? 'bg-transparent' : index < current ? 'bg-slate-900' : 'bg-slate-200'
                }`}
              />
            </div>
            <span className={`mt-2 text-[11px] leading-tight ${done ? 'font-medium text-slate-900' : 'text-slate-400'}`}>
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
