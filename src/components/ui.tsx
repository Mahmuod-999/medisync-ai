import type { ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'accent';
}

const toneClasses: Record<NonNullable<BadgeProps['tone']>, string> = {
  success: 'bg-green-100 text-green-700',
  warning: 'bg-amber-100 text-amber-700',
  error: 'bg-red-100 text-red-700',
  info: 'bg-sky-100 text-sky-700',
  neutral: 'bg-slate-100 text-slate-600',
  accent: 'bg-accent-100 text-accent-700',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`badge ${toneClasses[tone]}`}>{children}</span>;
}

export function DemoBanner({ label = 'Simulated AI output — not a medical diagnosis' }: { label?: string }) {
  return (
    <div className="flex items-start gap-2 rounded-xl bg-accent-50 border border-accent-200 px-3 py-2 text-xs text-accent-700">
      <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
      <span>
        <strong className="font-bold uppercase tracking-wide">Demo</strong> — {label}
      </span>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StatCard({
  icon,
  label,
  value,
  tone = 'primary',
}: {
  icon: ReactNode;
  label: string;
  value: string;
  tone?: 'primary' | 'accent' | 'success' | 'info';
}) {
  const tones: Record<string, string> = {
    primary: 'bg-primary-50 text-primary-600',
    accent: 'bg-accent-50 text-accent-500',
    success: 'bg-green-50 text-green-600',
    info: 'bg-sky-50 text-sky-600',
  };
  return (
    <div className="stat-card">
      <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${tones[tone]}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <p className="text-2xl font-bold text-slate-900 leading-tight">{value}</p>
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, hint }: { icon: ReactNode; title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
        {icon}
      </div>
      <p className="font-semibold text-slate-700">{title}</p>
      {hint && <p className="text-sm text-slate-500 mt-1">{hint}</p>}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in-up">
        <div className="sticky top-0 bg-white border-b border-slate-100 px-5 py-4 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">{title}</h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function SeverityBar({ value }: { value: number }) {
  const colors = ['bg-green-400', 'bg-green-500', 'bg-amber-400', 'bg-orange-500', 'bg-red-500'];
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-2 w-4 rounded-sm ${i <= value ? colors[value - 1] : 'bg-slate-200'}`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-slate-600">{value}/5</span>
    </div>
  );
}
