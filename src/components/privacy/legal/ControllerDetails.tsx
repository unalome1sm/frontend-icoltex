import { PRIVACY_CONTROLLER } from "@/lib/privacy";
import { PolicyLink } from "./PolicyLink";

const DETAILS = [
  ["Razón social", PRIVACY_CONTROLLER.legalName],
  ["NIT", PRIVACY_CONTROLLER.nit],
  ["Domicilio", PRIVACY_CONTROLLER.address],
  ["Teléfono", PRIVACY_CONTROLLER.phone],
] as const;

export function ControllerDetails() {
  return (
    <div className="space-y-1">
      {DETAILS.map(([label, value]) => (
        <p key={label}>
          <span className="font-medium text-slate-900">{label}:</span> {value}
        </p>
      ))}
      <p>
        <span className="font-medium text-slate-900">Correo electrónico:</span> <PolicyLink />
      </p>
    </div>
  );
}
