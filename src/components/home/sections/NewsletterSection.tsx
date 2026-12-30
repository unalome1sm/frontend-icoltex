"use client";

import { useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { PRIVACY_LINKS } from "@/lib/privacy";
import { useAuthSidebar } from "@/contexts/AuthSidebarContext";

const linkClass = "font-medium text-gray-700 underline underline-offset-2 hover:text-red-600";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { openAuth } = useAuthSidebar();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    setError("");
    if (!EMAIL_RE.test(trimmed)) {
      setError("Ingresa un correo válido");
      return;
    }
    setLoading(true);
    try {
      const data = await apiFetch<{ exists: boolean }>("/api/auth/email-status", {
        method: "POST",
        body: { email: trimmed },
      });
      openAuth(data.exists ? "login" : "register", { email: trimmed });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "No se pudo continuar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="descuento-bienvenida"
      className="w-full px-4 py-12 md:py-16"
      style={{ backgroundColor: "#EBEBEB" }}
    >
      <div className="mx-auto max-w-xl space-y-4 text-center">
        <h2 className="text-xl font-bold uppercase tracking-tight text-gray-800 md:text-2xl">
          Obtén 10% de descuento
        </h2>
        <p className="text-sm leading-relaxed text-gray-700">
          Crea tu cuenta para obtener 10% de descuento en tu primera compra. El
          descuento se aplica al pagar con tu sesión iniciada.
        </p>
        <p className="text-xs leading-relaxed text-gray-600">
          Al registrarte te pediremos autorizar el tratamiento de tus datos. Recibir
          novedades y promociones por correo es opcional y no afecta tu descuento.
          Consulta nuestra{" "}
          <Link href={PRIVACY_LINKS.policy} className={linkClass}>
            política de tratamiento de datos
          </Link>
          , el{" "}
          <Link href={PRIVACY_LINKS.notice} className={linkClass}>
            aviso de privacidad
          </Link>{" "}
          y las{" "}
          <Link href={PRIVACY_LINKS.purchaseTerms} className={linkClass}>
            condiciones de compra
          </Link>
          .
        </p>
        <form
          className="mx-auto flex max-w-md flex-col gap-3 pt-1"
          onSubmit={(e) => void handleSubmit(e)}
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ingresa tu correo electrónico"
            className="w-full rounded border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
            aria-label="Correo electrónico"
            required
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center rounded bg-red-600 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Continuando..." : "Inicia sesión o regístrate gratis"}
          </button>
        </form>
      </div>
    </section>
  );
}
