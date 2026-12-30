"use client";

import { PRIVACY_LINKS, type ConsentChoices } from "@/lib/privacy";
import { ConsentCheckbox } from "./ConsentCheckbox";
import { LegalLink } from "./LegalLink";

type Props = {
  value: ConsentChoices;
  onChange: (value: ConsentChoices) => void;
  /** What the data will be used for, e.g. "crear y administrar mi cuenta". */
  purpose: string;
  showMarketing?: boolean;
  marketingHint?: string;
  invalid?: boolean;
};

export function ConsentFields({
  value,
  onChange,
  purpose,
  showMarketing = true,
  marketingHint = "Opcional. Puedes darte de baja cuando quieras.",
  invalid,
}: Props) {
  return (
    <fieldset className="space-y-3">
      <legend className="sr-only">Autorizaciones de datos personales</legend>
      <ConsentCheckbox
        name="dataProcessing"
        checked={value.dataProcessing}
        invalid={invalid && !value.dataProcessing}
        onChange={(dataProcessing) => onChange({ ...value, dataProcessing })}
      >
        Autorizo a Icoltex el tratamiento de mis datos personales para {purpose}, según la{" "}
        <LegalLink href={PRIVACY_LINKS.policy}>política de tratamiento de datos</LegalLink> y el{" "}
        <LegalLink href={PRIVACY_LINKS.notice}>aviso de privacidad</LegalLink>.{" "}
        <span className="text-slate-500">(Obligatorio)</span>
      </ConsentCheckbox>
      {showMarketing ? (
        <ConsentCheckbox
          name="marketing"
          checked={value.marketing}
          onChange={(marketing) => onChange({ ...value, marketing })}
          hint={marketingHint}
        >
          Quiero recibir novedades y promociones de Icoltex por correo electrónico.
        </ConsentCheckbox>
      ) : null}
    </fieldset>
  );
}
