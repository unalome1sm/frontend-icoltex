import { Clock, Layers, Plug, type LucideIcon } from 'lucide-react';
import { formatSyncCount, formatSyncDate, type SyncStatus } from '../syncApi';

type StatusCard = {
  id: string;
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone?: 'ok' | 'warn';
};

function buildCards(status: SyncStatus | null): StatusCard[] {
  if (!status) {
    return [
      { id: 'last', label: 'Última sincronización', value: 'No disponible', hint: 'No se pudo consultar el estado', icon: Clock },
      { id: 'groups', label: 'Grupos en vitrina', value: 'No disponible', hint: 'No se pudo consultar el estado', icon: Layers },
      { id: 'api', label: 'API de Icoltex', value: 'No disponible', hint: 'No se pudo consultar el estado', icon: Plug },
    ];
  }

  const { groupCount, lastSyncedAt } = status.catalogVitrina;
  return [
    {
      id: 'last',
      label: 'Última sincronización',
      value: lastSyncedAt ? formatSyncDate(lastSyncedAt) : 'Sin sincronizar',
      hint: lastSyncedAt ? 'Fecha y hora de la última actualización' : 'Aún no hay datos de vitrina',
      icon: Clock,
      tone: lastSyncedAt ? undefined : 'warn',
    },
    {
      id: 'groups',
      label: 'Grupos en vitrina',
      value: formatSyncCount(groupCount),
      hint: 'Referencias agrupadas del catálogo',
      icon: Layers,
    },
    {
      id: 'api',
      label: 'API de Icoltex',
      value: status.configured ? 'Configurada' : 'Sin configurar',
      hint: status.configured ? 'Lista para sincronizar' : 'Faltan las credenciales en el servidor',
      icon: Plug,
      tone: status.configured ? 'ok' : 'warn',
    },
  ];
}

export function SyncStatusCards({
  status,
  loading,
}: {
  status: SyncStatus | null;
  loading: boolean;
}) {
  return (
    <div className="grid gap-4 @2xl:grid-cols-3">
      {buildCards(status).map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <Icon className="h-4 w-4 text-slate-400" aria-hidden />
            </div>
            {loading ? (
              <div className="mt-3 space-y-2" aria-hidden>
                <div className="h-7 w-32 max-w-full animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-40 max-w-full animate-pulse rounded bg-slate-100" />
              </div>
            ) : (
              <>
                <p
                  className={`mt-2 font-semibold tracking-tight tabular-nums ${
                    card.id === 'last' ? 'text-lg' : 'text-2xl'
                  } ${
                    card.tone === 'ok'
                      ? 'text-emerald-700'
                      : card.tone === 'warn'
                        ? 'text-amber-700'
                        : 'text-slate-900'
                  }`}
                >
                  {card.value}
                </p>
                <p className="mt-2 text-xs text-slate-500">{card.hint}</p>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
