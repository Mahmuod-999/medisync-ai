import { useState } from 'react';
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  ShieldX,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import type { Role } from '../types';
import { useStore } from '../data/store';

interface RoleSelectProps {
  onEnter: (role: Role) => void;
}

const roles: {
  id: Role;
  title: string;
  description: string;
  icon: React.ReactNode;
  user: string;
  meta: string;
  features: string[];
  accent: string;
}[] = [
  {
    id: 'patient',
    title: 'Patient Portal',
    description: 'Track your health, submit symptoms, chat with the demo assistant, and manage visits.',
    icon: <UserRound className="h-7 w-7" />,
    user: 'Sarah Mitchell',
    meta: 'Patient since March 2025',
    features: ['Symptom tracker', 'Document upload', 'AI chat (DEMO)', 'Appointments'],
    accent: 'bg-primary-600',
  },
  {
    id: 'doctor',
    title: 'Doctor Portal',
    description: 'Review patient submissions, read simulated AI summaries, and manage your schedule.',
    icon: <Stethoscope className="h-7 w-7" />,
    user: 'Dr. Amara Chen',
    meta: 'Internal Medicine · Northside Family Health',
    features: ['Patient list', 'Symptom review', 'AI summaries (DEMO)', 'Appointment management'],
    accent: 'bg-sky-600',
  },
  {
    id: 'admin',
    title: 'Admin Portal',
    description: 'Manage users, doctors, and clinics, and monitor platform-wide demo statistics.',
    icon: <ShieldCheck className="h-7 w-7" />,
    user: 'Noah Fields',
    meta: 'Platform Administrator',
    features: ['User management', 'Clinic management', 'Platform statistics', 'Appointment overview'],
    accent: 'bg-slate-700',
  },
];

const roleUserIds: Record<Role, string> = {
  patient: 'u-001',
  doctor: 'u-005',
  admin: 'u-009',
};

export function RoleSelect({ onEnter }: RoleSelectProps) {
  const [selected, setSelected] = useState<Role | null>(null);
  const { users } = useStore();

  const active = roles.find((r) => r.id === selected);
  const selectedUser = selected ? users.find((u) => u.id === roleUserIds[selected]) : undefined;
  const isSuspended = selectedUser?.status === 'Suspended';

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-900 via-primary-800 to-primary-900 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
        <div className="text-center mb-10 animate-fade-in-up">
          <div className="inline-flex items-center gap-2.5 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <HeartPulse className="h-7 w-7 text-accent-300" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">MediSync AI</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white max-w-2xl leading-tight">
            AI-Powered Multimodal Healthcare Platform
          </h1>
          <p className="mt-3 text-white/60 max-w-xl mx-auto text-sm sm:text-base">
            A fully interactive prototype with fictional demo data. Choose a portal to explore —
            every AI feature is clearly labeled as a simulation.
          </p>
        </div>

        <div className="grid gap-4 w-full max-w-4xl sm:grid-cols-3">
          {roles.map((r) => {
            const isSelected = selected === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setSelected(r.id)}
                className={`text-left rounded-2xl p-5 transition-all duration-200 border ${
                  isSelected
                    ? 'bg-white shadow-xl border-accent-300 ring-2 ring-accent-300 -translate-y-1'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:-translate-y-0.5'
                }`}
              >
                <div className={`h-12 w-12 rounded-xl ${r.accent} text-white flex items-center justify-center mb-4`}>
                  {r.icon}
                </div>
                <h2 className={`font-bold text-lg ${isSelected ? 'text-slate-900' : 'text-white'}`}>
                  {r.title}
                </h2>
                <p className={`text-sm mt-1 leading-relaxed ${isSelected ? 'text-slate-600' : 'text-white/60'}`}>
                  {r.description}
                </p>
                <ul className="mt-4 space-y-1">
                  {r.features.map((f) => (
                    <li
                      key={f}
                      className={`text-xs flex items-center gap-1.5 ${isSelected ? 'text-slate-500' : 'text-white/50'}`}
                    >
                      <span className="h-1 w-1 rounded-full bg-current" />
                      {f}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <div className="mt-8 w-full max-w-4xl flex flex-col items-center gap-3">
          {active ? isSuspended ? (
            <div className="w-full max-w-md rounded-xl bg-red-500/15 border border-red-400/40 px-4 py-3.5 text-center animate-fade-in-up">
              <p className="flex items-center justify-center gap-2 text-sm font-semibold text-red-200">
                <ShieldX className="h-4 w-4 shrink-0" />
                Your account has been suspended. Please contact the administrator.
              </p>
              <p className="text-xs text-red-200/70 mt-1">
                Portal access is blocked until the administrator restores this account.
              </p>
            </div>
          ) : (
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3 animate-fade-in-up">
              <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-sm text-white/80 text-center">
                Continuing as <strong className="text-white">{active.user}</strong> — {active.meta}
              </div>
              <button onClick={() => onEnter(active.id)} className="btn bg-accent-400 text-accent-900 hover:bg-accent-300 px-6 py-3 text-base shadow-lg">
                Enter {active.title} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <p className="text-white/50 text-sm">Select a portal above to continue</p>
          )}
          <p className="text-[11px] text-white/40 text-center max-w-md mt-2">
            This is a demo login screen — no credentials are required and no real accounts exist.
            Nothing shown constitutes medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}
