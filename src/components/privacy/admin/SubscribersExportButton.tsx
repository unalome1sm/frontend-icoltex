"use client";

import { useEffect, useState } from "react";
import { downloadSubscribersCsv, fetchSubscribersSummary } from "@/lib/privacy";

export function SubscribersExportButton() {
  const [activeCount, setActiveCount] = useState<number | null>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchSubscribersSummary()
      .then((summary) => {
        if (!cancelled && summary) setActiveCount(summary.activeCount);
      })
      .catch(() => {
        // The export is secondary to the customer list; stay hidden.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (activeCount === null) return null;

  async function handleExport() {
    setExporting(true);
    setError("");
    try {
      await downloadSubscribersCsv();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron exportar los suscriptores");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        onClick={() => void handleExport()}
        disabled={exporting || activeCount === 0}
        title="Descarga en CSV los clientes que autorizaron recibir publicidad por correo"
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
      >
        {exporting
          ? "Exportando…"
          : `Exportar suscriptores (${new Intl.NumberFormat("es-CO").format(activeCount)})`}
      </button>
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
