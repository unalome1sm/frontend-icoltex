"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useAuthSidebar } from "@/contexts/AuthSidebarContext";
import { NavMegaMenu } from "./NavMegaMenu";
import { NavSearchSuggest } from "./search";
import {
  NAV_CATALOG_ITEMS,
  isNavCatalogLinkItem,
  isNavItemActive,
  isNavLinkItemActive,
  navMegaMenuHref,
  navMegaMenuSectionsForLinea,
  resolveLineaForNav,
} from "@/lib/catalog";
import { fetchCatalogFilterMeta, type CatalogFilterMeta } from "@/lib/catalog";

const NAV_LOGO_DESKTOP_SRC = "/icons/LOGOS-02.svg";
const NAV_LOGO_MOBILE_SRC = "/icons/LOGOS-03.svg";
/** Figma: Sarabun 14 / Regular / line-height 100% */
const NAV_CATEGORY_TYPE =
  "text-[14px] font-normal leading-none tracking-normal text-slate-900";

/** Isolated so reading search params does not opt the navbar out of prerendering. */
function NavSearchParamsObserver({ onChange }: { onChange: (search: string) => void }) {
  const search = useSearchParams().toString();
  useEffect(() => {
    onChange(search);
  }, [search, onChange]);
  return null;
}

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { openAuth } = useAuthSidebar();
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const lineaParam = useMemo(
    () => (search ? new URLSearchParams(search).get("linea") : null),
    [search],
  );
  const outletParam = useMemo(
    () => (search ? new URLSearchParams(search).get("outlet") : null),
    [search],
  );

  const { openCart, itemCount } = useCart();
  const headerRef = useRef<HTMLElement>(null);
  const closeMenuTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [meta, setMeta] = useState<CatalogFilterMeta | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  useEffect(() => {
    fetchCatalogFilterMeta()
      .then(setMeta)
      .catch(() => setMeta(null))
      .finally(() => setLoadingMeta(false));
  }, []);

  const closeMenus = useCallback(() => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
    setOpenMenuId(null);
    setMobileOpen(false);
    setMobileExpandedId(null);
  }, []);

  const openDesktopMenu = useCallback((id: string) => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
    setOpenMenuId(id);
  }, []);

  const scheduleCloseDesktopMenu = useCallback(() => {
    if (closeMenuTimerRef.current) clearTimeout(closeMenuTimerRef.current);
    closeMenuTimerRef.current = setTimeout(() => {
      setOpenMenuId(null);
      closeMenuTimerRef.current = null;
    }, 120);
  }, []);

  const cancelCloseDesktopMenu = useCallback(() => {
    if (closeMenuTimerRef.current) {
      clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (closeMenuTimerRef.current) clearTimeout(closeMenuTimerRef.current);
    };
  }, []);

  const locationKey = `${pathname}?${search}`;
  const [prevLocationKey, setPrevLocationKey] = useState(locationKey);
  if (locationKey !== prevLocationKey) {
    setPrevLocationKey(locationKey);
    setOpenMenuId(null);
    setMobileOpen(false);
    setMobileExpandedId(null);
  }

  useEffect(() => {
    cancelCloseDesktopMenu();
  }, [locationKey, cancelCloseDesktopMenu]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [closeMenus]);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (!openMenuId) return;
      if (headerRef.current?.contains(e.target as Node)) return;
      setOpenMenuId(null);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openMenuId]);

  const openItem = NAV_CATALOG_ITEMS.find((item) => item.id === openMenuId);

  return (
    <header
      ref={headerRef}
      className="relative w-full overflow-visible border-b border-slate-200 bg-white"
      onMouseEnter={cancelCloseDesktopMenu}
      onMouseLeave={scheduleCloseDesktopMenu}
    >
      <Suspense fallback={null}>
        <NavSearchParamsObserver onChange={setSearch} />
      </Suspense>
      <div className="relative flex w-full items-center justify-between gap-3 overflow-visible px-4 py-4 sm:gap-4 sm:px-6 lg:px-8">
        {/* Izquierda: hamburger (móvil) + logo (desktop) */}
        <div className="flex min-w-9 shrink-0 items-center justify-start lg:min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center text-slate-700 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link
            href="/"
            className="m-0 hidden h-9 shrink-0 items-center justify-start overflow-visible p-0 leading-none outline-offset-2 [-webkit-tap-highlight-color:transparent] lg:flex"
            aria-label="Icoltex - Inicio"
            onClick={closeMenus}
          >
            <Image
              src={NAV_LOGO_DESKTOP_SRC}
              alt="Icoltex"
              width={1070}
              height={195}
              className="m-0 block h-5 w-auto object-contain object-left p-0"
              priority
              unoptimized
            />
          </Link>
        </div>

        {/* Centro: logo compacto (móvil) */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:hidden"
          aria-label="Icoltex - Inicio"
          onClick={closeMenus}
        >
          <Image
            src={NAV_LOGO_MOBILE_SRC}
            alt="Icoltex"
            width={1920}
            height={1080}
            className="h-5 w-auto max-h-5 max-w-[6rem] object-contain object-center"
            priority
            unoptimized
          />
        </Link>

        {/* Desktop: menú de categorías */}
        <nav
          className="hidden flex-1 items-center justify-center gap-1 lg:flex"
          aria-label="Categorías"
        >
          {NAV_CATALOG_ITEMS.map((item) => {
            const isOpen = openMenuId === item.id;

            if (isNavCatalogLinkItem(item)) {
              const linkActive = isNavLinkItemActive(item, pathname, outletParam);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative mx-3 py-2 transition-colors hover:text-slate-600 ${NAV_CATEGORY_TYPE}`}
                >
                  {item.label}
                  {linkActive && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                      aria-hidden
                    />
                  )}
                </Link>
              );
            }

            const isActive =
              isOpen || isNavItemActive(item.label, pathname, lineaParam, meta);

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => openDesktopMenu(item.id)}
                onFocus={() => openDesktopMenu(item.id)}
                aria-expanded={isOpen}
                aria-haspopup="true"
                className={`relative mx-3 py-2 transition-colors hover:text-slate-600 ${NAV_CATEGORY_TYPE}`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                    aria-hidden
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Búsqueda (desktop) + bolsa */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavSearchSuggest
            meta={meta}
            onNavigate={closeMenus}
            variant="desktop"
            className="hidden w-40 sm:w-48 lg:block"
            iconClassName="h-3.5 w-3.5"
            inputClassName="w-full rounded-full border border-slate-200 bg-slate-100 py-1.5 pl-8 pr-3 text-body-s placeholder:text-slate-500 focus:border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-300"
          />

          <button
            type="button"
            onClick={openCart}
            className="relative flex h-9 w-9 shrink-0 items-center justify-center text-slate-700 transition-colors hover:text-slate-900"
            aria-label="Bolsa de compras"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-medium text-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="hidden h-9 shrink-0 items-center overflow-visible lg:flex"
            aria-label={isAuthenticated ? "Mi cuenta" : "Iniciar sesión"}
            onClick={() => {
              closeMenus();
              if (isAuthenticated) {
                router.push("/account");
              } else {
                openAuth("login");
              }
            }}
          >
            <Image
              src={NAV_LOGO_MOBILE_SRC}
              alt=""
              width={400}
              height={380}
              className="h-5 w-auto object-contain"
              priority
              unoptimized
            />
          </button>
        </div>
      </div>

      {/* Desktop mega menú */}
      {openItem && !isNavCatalogLinkItem(openItem) && (
        <NavMegaMenu
          item={openItem}
          linea={resolveLineaForNav(openItem.label, meta)}
          sections={navMegaMenuSectionsForLinea(openItem.label, meta)}
          meta={meta}
          loading={loadingMeta}
          onClose={() => setOpenMenuId(null)}
        />
      )}

      {/* Móvil: drawer de navegación */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="border-b border-slate-100 px-4 py-3">
            <NavSearchSuggest
              meta={meta}
              onNavigate={closeMenus}
              variant="mobile"
              className="relative"
              iconClassName="left-3 h-4 w-4"
              inputClassName="w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-9 pr-3 text-body-s"
            />
          </div>

          <nav className="max-h-[70vh] overflow-y-auto px-2 py-2" aria-label="Categorías móvil">
            {NAV_CATALOG_ITEMS.map((item) => {
              if (isNavCatalogLinkItem(item)) {
                const linkActive = isNavLinkItemActive(item, pathname, outletParam);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={closeMenus}
                    className={`relative block rounded-md px-3 py-3 hover:bg-slate-50 ${NAV_CATEGORY_TYPE}`}
                  >
                    {item.label}
                    {linkActive && (
                      <span
                        className="absolute bottom-2 left-3 right-3 h-0.5 bg-red-600"
                        aria-hidden
                      />
                    )}
                  </Link>
                );
              }

              const expanded = mobileExpandedId === item.id;
              const linea = resolveLineaForNav(item.label, meta);
              const sections = navMegaMenuSectionsForLinea(item.label, meta);
              const isActive = isNavItemActive(item.label, pathname, lineaParam, meta);

              return (
                <div key={item.id} className="border-b border-slate-100 last:border-0">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                    className={`relative flex w-full items-center justify-between rounded-md px-3 py-3 text-left hover:bg-slate-50 ${NAV_CATEGORY_TYPE} ${
                      isActive ? "text-red-600" : ""
                    }`}
                    aria-expanded={expanded}
                  >
                    {item.label}
                    <span className="text-slate-400">{expanded ? "−" : "+"}</span>
                  </button>

                  {expanded && (
                    <div className="space-y-3 px-3 pb-3">
                      {loadingMeta ? (
                        <p className="py-2 text-body-s text-slate-500">Cargando…</p>
                      ) : sections.length === 0 ? (
                        <p className="py-2 text-body-s text-slate-500">Sin filtros disponibles</p>
                      ) : (
                        sections.map((section) => (
                          <div key={section.title}>
                            <p className="mb-1 text-body-s font-semibold text-slate-900">
                              {section.title}
                            </p>
                            {section.links.map((entry) => (
                              <Link
                                key={`${entry.kind}:${entry.filterValue}`}
                                href={navMegaMenuHref(linea, entry)}
                                onClick={closeMenus}
                                className="block py-1.5 text-body-s text-slate-600 hover:text-red-600"
                              >
                                {entry.displayLabel}
                              </Link>
                            ))}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
