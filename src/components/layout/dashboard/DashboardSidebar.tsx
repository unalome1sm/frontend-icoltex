'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Warehouse,
  Users,
  RefreshCw,
  Package,
  Shield,
  Store,
  LogOut,
  type LucideIcon,
} from 'lucide-react';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
};

const primaryNav: NavItem[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/ventas', label: 'Ventas', icon: ShoppingCart, badge: 8 },
  { href: '/admin/inventario', label: 'Inventario', icon: Warehouse, badge: 12 },
  { href: '/admin/clientes', label: 'Clientes', icon: Users },
];

const systemNav: NavItem[] = [
  { href: '/admin/sync', label: 'Sincronización SAP', icon: RefreshCw },
  { href: '/admin/products', label: 'Catálogo vitrina', icon: Package },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/admins', label: 'Administradores', icon: Shield },
];

function isActivePath(pathname: string, href: string) {
  if (href === '/admin') return pathname === '/admin';
  return pathname.startsWith(href);
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActivePath(pathname, item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        active
          ? 'bg-brand/10 text-brand'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
      {item.badge != null && item.badge > 0 && (
        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] font-semibold text-white">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export function DashboardSidebar({
  onLogout,
  adminEmail,
}: {
  onLogout: () => void;
  adminEmail?: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-14 items-center border-b border-slate-200 px-4">
        <Link href="/admin" className="text-lg font-bold tracking-tight text-brand">
          ICOLTEX
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto p-4">
        <div className="space-y-0.5">
          {primaryNav.map((item) => (
            <NavLink key={item.href} item={item} pathname={pathname} />
          ))}
        </div>

        <div>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Sistema
          </p>
          <div className="space-y-0.5">
            {systemNav.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </div>
        </div>
      </nav>

      <div className="border-t border-slate-200 p-4 space-y-2">
        <div className="px-3 py-1">
          <p className="text-sm font-medium text-slate-900">Administrador / Icoltex</p>
          {adminEmail && (
            <p className="truncate text-xs text-slate-500">{adminEmail}</p>
          )}
        </div>
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <Store className="h-4 w-4 shrink-0" />
          Ir a la tienda
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
