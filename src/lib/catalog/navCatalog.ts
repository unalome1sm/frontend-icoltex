import {
  DEFAULT_SHOP_FILTERS,
  shopFiltersToSearchParams,
  type CatalogFilterMeta,
  usosForLinea,
  prendasForLinea,
} from "./shopFilters";
import { NAV_MEGA_MENU_TREE } from "./navMegaMenuTree";

/**
 * Valores canónicos de filtro1 en JSON/SAP.
 * Tras sync (POST /api/sync/catalog-vitrina), el mega menú usa estos keys en filter-meta.
 */
export const NAV_FILTRO1_BY_ID = {
  antifluidos: "ANTIFLUIDOS",
  dotacion: "DOTACIÓN",
  moda: "MODA",
  hogar: "HOGAR Y DECORACION",
  publicidad: "PUBLICIDAD",
  deportivo: "DEPORTIVO",
} as const;

export type NavCatalogId = keyof typeof NAV_FILTRO1_BY_ID;

export type NavCatalogMegaMenuItem = {
  id: NavCatalogId;
  label: string;
};

export type NavCatalogLinkItem = {
  id: string;
  label: string;
  href: string;
};

export type NavCatalogItem = NavCatalogMegaMenuItem | NavCatalogLinkItem;

export function isNavCatalogLinkItem(item: NavCatalogItem): item is NavCatalogLinkItem {
  return "href" in item;
}

export function shopUrlForOutlet(): string {
  const filters = { ...DEFAULT_SHOP_FILTERS, outlet: true };
  const qs = shopFiltersToSearchParams(filters).toString();
  return qs ? `/shop?${qs}` : "/shop";
}

/** Ítems del navbar según Figma (orden fijo). */
export const NAV_CATALOG_ITEMS = [
  { id: "antifluidos", label: "Antifluidos" },
  { id: "dotacion", label: "Dotación" },
  { id: "moda", label: "Moda" },
  { id: "hogar", label: "Hogar y decoración" },
  { id: "publicidad", label: "Publicidad" },
  { id: "deportivo", label: "Deportivo" },
  { id: "outlet", label: "Outlet", href: shopUrlForOutlet() },
  { id: "tiendas", label: "Tiendas", href: "/stores" },
] as const satisfies readonly NavCatalogItem[];

/** Mega menú: usos (filtro2 / Por sector) y prendas (filtro3 / Por uso). */
export type NavMegaMenuLink = {
  /** Text shown in the mega menu (Figma label). */
  displayLabel: string;
  /** Catalog value for shop query params (filter-meta literal). */
  filterValue: string;
  kind: "uso" | "prenda";
};

export type NavMegaMenuSection = {
  title: "Por sector" | "Por uso";
  kind: "uso" | "prenda";
  links: NavMegaMenuLink[];
};

/** One row in a packed mega-menu column (Figma newspaper flow). */
export type NavMegaMenuCell =
  | { kind: "heading"; title: "Por sector" | "Por uso" }
  | { kind: "link"; link: NavMegaMenuLink };

export type NavMegaMenuColumn = {
  cells: NavMegaMenuCell[];
};

/** Rows per column including section headings (Figma ~6). */
const ROWS_PER_COLUMN = 6;

const ITEMS_PER_COLUMN = 5;
const MAX_COLUMNS = 6;

function normalizeNavKey(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ");
}

function canonicalFiltro1ForNavLabel(label: string): string | undefined {
  const item = NAV_CATALOG_ITEMS.find(
    (entry) =>
      !isNavCatalogLinkItem(entry) &&
      normalizeNavKey(entry.label) === normalizeNavKey(label),
  );
  if (!item || isNavCatalogLinkItem(item)) return undefined;
  return NAV_FILTRO1_BY_ID[item.id];
}

function findLineaInMeta(meta: CatalogFilterMeta, candidate: string): string | undefined {
  const norm = normalizeNavKey(candidate);
  const exact = meta.lineas.find((linea) => normalizeNavKey(linea) === norm);
  if (exact) return exact;

  return meta.lineas.find((linea) => {
    const lineaNorm = normalizeNavKey(linea);
    return lineaNorm.includes(norm) || norm.includes(lineaNorm);
  });
}

/** Resuelve el label del menú al valor real de `filtro1` / línea en el catálogo. */
export function resolveLineaForNav(
  label: string,
  meta: CatalogFilterMeta | null,
): string {
  const canonical = canonicalFiltro1ForNavLabel(label);

  if (meta?.lineas?.length) {
    if (canonical) {
      const fromCanonical = findLineaInMeta(meta, canonical);
      if (fromCanonical) return fromCanonical;
    }

    const fromLabel = findLineaInMeta(meta, label);
    if (fromLabel) return fromLabel;
  }

  if (canonical) return canonical;
  return label;
}

/** @deprecated Use resolveLineaForNav */
export function resolveClaseForNav(
  label: string,
  meta: CatalogFilterMeta | null,
): string {
  return resolveLineaForNav(label, meta);
}

export function productosForNavItem(
  label: string,
  meta: CatalogFilterMeta | null,
): string[] {
  if (!meta) return [];
  const linea = resolveLineaForNav(label, meta);
  return meta.productosByLinea?.[linea] ?? [];
}

/** @deprecated Use productosForNavItem */
export function categoriasForNavItem(
  label: string,
  meta: CatalogFilterMeta | null,
): string[] {
  return productosForNavItem(label, meta);
}

export function shopUrlForLinea(linea: string, nombreVitrina?: string): string {
  const filters = {
    ...DEFAULT_SHOP_FILTERS,
    filtro1: linea,
    nombre: nombreVitrina?.trim() ?? "",
  };
  const qs = shopFiltersToSearchParams(filters).toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function shopUrlForUso(linea: string, uso: string): string {
  const filters = {
    ...DEFAULT_SHOP_FILTERS,
    filtro1: linea,
    filtro2: [uso.trim()],
  };
  const qs = shopFiltersToSearchParams(filters).toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export function shopUrlForPrenda(linea: string, prenda: string): string {
  const filters = {
    ...DEFAULT_SHOP_FILTERS,
    filtro1: linea,
    filtro3: [prenda.trim()],
  };
  const qs = shopFiltersToSearchParams(filters).toString();
  return qs ? `/shop?${qs}` : "/shop";
}

function findMetaValue(values: string[], candidate: string): string | undefined {
  const norm = normalizeNavKey(candidate);
  const exact = values.find((value) => normalizeNavKey(value) === norm);
  if (exact) return exact;

  // Soft match: candidate is a segment of "A / B" (Figma short labels).
  return values.find((value) =>
    value
      .split(" / ")
      .map((part) => normalizeNavKey(part.trim()))
      .includes(norm),
  );
}

function navCatalogIdForLabel(label: string): NavCatalogId | undefined {
  const item = NAV_CATALOG_ITEMS.find(
    (entry) =>
      !isNavCatalogLinkItem(entry) &&
      normalizeNavKey(entry.label) === normalizeNavKey(label),
  );
  if (!item || isNavCatalogLinkItem(item)) return undefined;
  return item.id;
}

/**
 * Usos + prendas curados (árbol Figma ∩ filter-meta).
 * `displayLabel` = Figma; `filterValue` = literal del meta para query params.
 */
export function navMegaMenuLinksForLinea(
  label: string,
  meta: CatalogFilterMeta | null,
): NavMegaMenuLink[] {
  const sections = navMegaMenuSectionsForLinea(label, meta);
  return sections.flatMap((section) => section.links);
}

/** Secciones "Por sector" / "Por uso" para el layout Figma. */
export function navMegaMenuSectionsForLinea(
  label: string,
  meta: CatalogFilterMeta | null,
): NavMegaMenuSection[] {
  if (!meta) return [];
  const navId = navCatalogIdForLabel(label);
  if (!navId) return [];

  const tree = NAV_MEGA_MENU_TREE[navId];
  const linea = resolveLineaForNav(label, meta);
  const usos = usosForLinea(meta, linea);
  const prendas = prendasForLinea(meta, linea);

  // Soft-match can map several Figma labels onto one SAP "A / B" value; keep one link per filterValue.
  const sectorLinks: NavMegaMenuLink[] = [];
  const seenUsos = new Set<string>();
  for (const sector of tree.sectores) {
    const filterValue = findMetaValue(usos, sector.match);
    if (!filterValue || seenUsos.has(filterValue)) continue;
    seenUsos.add(filterValue);
    sectorLinks.push({
      displayLabel: sector.display,
      filterValue,
      kind: "uso",
    });
  }

  const prendaLinks: NavMegaMenuLink[] = [];
  const seenPrendas = new Set<string>();
  for (const prenda of tree.prendas) {
    const filterValue = findMetaValue(prendas, prenda.match);
    if (!filterValue || seenPrendas.has(filterValue)) continue;
    seenPrendas.add(filterValue);
    prendaLinks.push({
      displayLabel: prenda.display,
      filterValue,
      kind: "prenda",
    });
  }

  const sections: NavMegaMenuSection[] = [];
  if (sectorLinks.length) {
    sections.push({ title: "Por sector", kind: "uso", links: sectorLinks });
  }
  if (prendaLinks.length) {
    sections.push({ title: "Por uso", kind: "prenda", links: prendaLinks });
  }
  return sections;
}

export function navMegaMenuHref(linea: string, link: NavMegaMenuLink): string {
  return link.kind === "uso"
    ? shopUrlForUso(linea, link.filterValue)
    : shopUrlForPrenda(linea, link.filterValue);
}

/**
 * Pack a single Figma stream into columns (~6 rows each).
 * Headings count as one row so "Por uso" can start mid-column.
 */
export function packNavMegaMenuColumns(
  cells: NavMegaMenuCell[],
  rowsPerColumn: number = ROWS_PER_COLUMN,
): NavMegaMenuColumn[] {
  if (cells.length === 0) return [];

  const columns: NavMegaMenuColumn[] = [];
  let current: NavMegaMenuCell[] = [];

  for (const cell of cells) {
    if (current.length >= rowsPerColumn) {
      columns.push({ cells: current });
      current = [];
    }
    current.push(cell);
  }
  if (current.length) columns.push({ cells: current });
  return columns;
}

/** Desktop mega menú: newspaper column flow for a nav line. */
export function navMegaMenuColumnsForLinea(
  label: string,
  meta: CatalogFilterMeta | null,
): NavMegaMenuColumn[] {
  const sections = navMegaMenuSectionsForLinea(label, meta);
  const cells: NavMegaMenuCell[] = [];

  for (const section of sections) {
    cells.push({ kind: "heading", title: section.title });
    for (const link of section.links) {
      cells.push({ kind: "link", link });
    }
  }

  return packNavMegaMenuColumns(cells);
}

/** @deprecated Prefer navMegaMenuColumnsForLinea for desktop layout. */
export function chunkNavMegaMenuLinks(links: NavMegaMenuLink[]): NavMegaMenuLink[][] {
  if (links.length === 0) return [];

  const colCount = Math.max(1, Math.ceil(links.length / ROWS_PER_COLUMN));
  const perCol = Math.ceil(links.length / colCount);
  const cols: NavMegaMenuLink[][] = [];

  for (let i = 0; i < links.length; i += perCol) {
    cols.push(links.slice(i, i + perCol));
  }
  return cols;
}

/** @deprecated Use shopUrlForLinea */
export function shopUrlForClase(clase: string, categoria?: string): string {
  return shopUrlForLinea(clase, categoria);
}

export function shopUrlForSearch(query: string): string {
  const q = query.trim();
  if (!q) return "/shop";
  const filters = { ...DEFAULT_SHOP_FILTERS, q };
  const qs = shopFiltersToSearchParams(filters).toString();
  return `/shop?${qs}`;
}

/** Divide productos (nombreVitrina) en columnas para el mega menú. */
export function chunkCategorias(categorias: string[]): string[][] {
  if (categorias.length === 0) return [];

  const cols: string[][] = [];
  for (let i = 0; i < categorias.length && cols.length < MAX_COLUMNS; i += ITEMS_PER_COLUMN) {
    cols.push(categorias.slice(i, i + ITEMS_PER_COLUMN));
  }
  return cols;
}

export function isNavItemActive(
  label: string,
  pathname: string,
  lineaParam: string | null,
  meta: CatalogFilterMeta | null,
): boolean {
  if (pathname !== "/shop" || !lineaParam) return false;
  const resolved = resolveLineaForNav(label, meta);
  const canonical = canonicalFiltro1ForNavLabel(label);
  return (
    normalizeNavKey(lineaParam) === normalizeNavKey(resolved) ||
    normalizeNavKey(lineaParam) === normalizeNavKey(label) ||
    (canonical != null && normalizeNavKey(lineaParam) === normalizeNavKey(canonical))
  );
}

function isOutletQueryActive(outletParam: string | null): boolean {
  if (!outletParam) return false;
  const v = outletParam.trim().toLowerCase();
  return v === "y" || v === "1" || v === "true";
}

/** Active state for direct nav links (Outlet, Tiendas). */
export function isNavLinkItemActive(
  item: NavCatalogLinkItem,
  pathname: string,
  outletParam: string | null,
): boolean {
  if (item.id === "outlet") {
    return pathname === "/shop" && isOutletQueryActive(outletParam);
  }
  if (item.id === "tiendas") {
    return pathname === "/stores" || pathname.startsWith("/stores/");
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
