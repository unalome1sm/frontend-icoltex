'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { LogOut, ShoppingBag, User } from 'lucide-react';
import { getApiUrl, getAuthHeaders } from '@/lib/api';

export function AccountLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState<{ email: string; nombre?: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('icoltex_token');
    if (!token) {
      router.replace('/login');
      setChecking(false);
      return;
    }
    fetch(getApiUrl('/api/auth/me'), {
      credentials: 'include',
      headers: getAuthHeaders(),
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.removeItem('icoltex_token');
          router.replace('/login');
          return;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.admin) {
          router.replace('/admin');
          return;
        }
        if (data?.user) {
          setUser(data.user);
        } else {
          router.replace('/login');
        }
      })
      .catch(() => {
        router.replace('/login');
      })
      .finally(() => {
        setChecking(false);
      });
  }, [router]);

  async function handleLogout() {
    try {
      await fetch(getApiUrl('/api/auth/logout'), {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
      });
    } catch {
      // ignore
    }
    localStorage.removeItem('icoltex_token');
    router.replace('/login');
    router.refresh();
  }

  if (checking) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-slate-500">Verificando sesión...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const greetingName = user.nombre?.trim() || 'ahí';
  const purchasesActive = pathname === '/account' || pathname.startsWith('/account/orders');
  const profileActive = pathname === '/account/profile';

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-10 lg:flex-row lg:items-start">
      <aside className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-5 lg:w-60">
        <p className="text-lg font-semibold text-slate-900">Hola, {greetingName}</p>
        <p className="mt-1 truncate text-sm text-slate-500">{user.email}</p>
        <nav className="mt-6 space-y-1">
          <Link
            href="/account"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
              purchasesActive
                ? 'bg-brand/10 text-brand'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Mis compras
          </Link>
          <Link
            href="/account/profile"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
              profileActive
                ? 'bg-brand/10 text-brand'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <User className="h-4 w-4" />
            Mis datos
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
