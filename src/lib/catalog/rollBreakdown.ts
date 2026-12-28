/** Roll / meter breakdown helpers for PDP (mirrors backend packaging helpers). */

export type RollBreakdown = {
  meters: number;
  metrosPorRollo: number;
  rollosCompletos: number;
  metrosSueltos: number;
  esRolloExacto: boolean;
};

/** 55 m with 50 m/roll → 1 rollo + 5 m */
export function breakdownMetersIntoRolls(
  meters: number,
  metrosPorRollo: number,
): RollBreakdown | null {
  if (!Number.isFinite(meters) || meters <= 0) return null;
  if (!Number.isFinite(metrosPorRollo) || metrosPorRollo <= 0) return null;

  const rollosCompletos = Math.floor(meters / metrosPorRollo + 1e-9);
  const metrosSueltos =
    Math.round((meters - rollosCompletos * metrosPorRollo) * 1000) / 1000;

  return {
    meters,
    metrosPorRollo,
    rollosCompletos,
    metrosSueltos,
    esRolloExacto: rollosCompletos > 0 && metrosSueltos === 0,
  };
}

export function formatRollBreakdown(b: RollBreakdown): string {
  if (b.rollosCompletos <= 0) {
    const faltan =
      Math.round((b.metrosPorRollo - b.meters) * 1000) / 1000;
    return `${formatMeters(b.meters)} m (aún no completa 1 rollo; faltan ${formatMeters(faltan)} m)`;
  }
  if (b.esRolloExacto) {
    const label =
      b.rollosCompletos === 1
        ? "1 rollo completo"
        : `${b.rollosCompletos} rollos completos`;
    return `${label} (${formatMeters(b.meters)} m)`;
  }
  const rollos =
    b.rollosCompletos === 1 ? "1 rollo" : `${b.rollosCompletos} rollos`;
  return `${rollos} + ${formatMeters(b.metrosSueltos)} m`;
}

function formatMeters(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return value.toLocaleString("es-CO", { maximumFractionDigits: 2 });
}

/** Convert kg to meters using kg/m. */
export function kgToMeters(kg: number, pesoPorMetroKg: number): number | null {
  if (!Number.isFinite(kg) || kg <= 0) return null;
  if (!Number.isFinite(pesoPorMetroKg) || pesoPorMetroKg <= 0) return null;
  return Math.round((kg / pesoPorMetroKg) * 1000) / 1000;
}

const DEFAULT_ROLL_RANGE_DELTA_M = 3;

/** "Aprox. entre 48 y 52 m por rollo" */
export function formatRollApproxRange(
  metrosPorRollo: number,
  deltaMeters: number = DEFAULT_ROLL_RANGE_DELTA_M,
): string | null {
  if (!Number.isFinite(metrosPorRollo) || metrosPorRollo <= 0) return null;
  if (!Number.isFinite(deltaMeters) || deltaMeters < 0) return null;

  const min = Math.max(0, roundMeters(metrosPorRollo - deltaMeters));
  const max = roundMeters(metrosPorRollo + deltaMeters);
  return `Aprox. entre ${formatMeters(min)} y ${formatMeters(max)} m por rollo`;
}

function roundMeters(value: number): number {
  return Math.round(value * 1000) / 1000;
}
