import { useState, type ReactNode } from 'react';
import { HeartPulse, LogOut, Menu, X } from 'lucide-react';
import type { Role } from '../types';

export interface NavItem {
  id: string;
  label: string;
  icon: ReactNode;
}

interface AppShellProps {
  role: Role;
  roleName: string;
  userName: string;
  userMeta: string;
  nav: NavItem[];
  active: string;
  onNavigate: (id: string) => void;
  onExit: () => void;
  children: ReactNode;
}

export function AppShell({
  role,
  roleName,
  userName,
  userMeta,
  nav,
  active,
  onNavigate,
  onExit,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <div className="flex h-full flex-col bg-primary-900 text-white">
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
          <HeartPulse className="h-6 w-6 text-accent-300" />
        </div>
        <div>
          <p className="font-bold leading-tight">MediSync AI</p>
          <p className="text-[11px] text-white/50 uppercase tracking-wider">Demo Prototype</p>
        </div>
      </div>

      <div className="mx-4 mb-2 rounded-xl bg-white/5 px-3 py-2">
        <p className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">
          {roleName}
        </p>
        <p className="text-sm font-semibold">{userName}</p>
        <p className="text-xs text-white/50">{userMeta}</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {nav.map((item) => {
          const isActive = item.id === active;
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white text-primary-800 shadow-sm'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className={isActive ? 'text-primary-600' : 'text-white/60'}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          onClick={onExit}
          className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Exit Portal
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      <aside className="hidden lg:block w-64 shrink-0 fixed inset-y-0 left-0 z-30">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 animate-fade-in-up">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute -right-11 top-4 h-9 w-9 rounded-lg bg-white shadow flex items-center justify-center text-slate-600"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </div>
        </div>
      )}

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between bg-primary-900 px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-bold">MediSync AI</span>
          </div>
          <span className="text-xs bg-white/10 rounded-full px-2.5 py-1 uppercase tracking-wide font-semibold">
            {role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>

        <footer className="px-6 pb-6 pt-2">
          <p className="text-center text-[11px] text-slate-400">
            MediSync AI is a fictional demo prototype. All data is simulated and no output is a
            real medical diagnosis.
          </p>
        </footer>
      </div>
    </div>
  );
}
