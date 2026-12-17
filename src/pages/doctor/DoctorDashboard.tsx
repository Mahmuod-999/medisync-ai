import { Activity, CalendarCheck, ClipboardList, FileText, Users } from 'lucide-react';
import { useStore } from '../../data/store';
import { PageHeader, StatCard, SeverityBar, Badge, DemoBanner } from '../../components/ui';

interface DoctorDashboardProps {
  onNavigate: (id: string) => void;
}

export function DoctorDashboard({ onNavigate }: DoctorDashboardProps) {
  const { symptoms, appointments, documents } = useStore();
  const pending = symptoms.filter((s) => s.status !== 'Reviewed');
  const upcoming = appointments
    .filter((a) => a.status === 'Scheduled' || a.status === 'Pending')
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <>
      <PageHeader
        title="Doctor Dashboard"
        subtitle="Dr. Amara Chen · Internal Medicine. All figures come from fictional demo data."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Users className="h-5 w-5" />} label="Active patients" value="182" />
        <StatCard icon={<ClipboardList className="h-5 w-5" />} label="Symptom logs to review" value={String(pending.length)} tone="accent" />
        <StatCard icon={<CalendarCheck className="h-5 w-5" />} label="Upcoming appointments" value={String(upcoming.length)} tone="info" />
        <StatCard icon={<FileText className="h-5 w-5" />} label="Documents shared" value={String(documents.length)} tone="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Triage queue</h2>
            <button onClick={() => onNavigate('review')} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              Review all
            </button>
          </div>
          <DemoBanner label="Severity and triage hints are simulated and must not guide real care decisions." />
          <div className="mt-3 space-y-3">
            {pending.slice(0, 4).map((s) => (
              <button
                key={s.id}
                onClick={() => onNavigate('review')}
                className="w-full text-left rounded-xl border border-slate-200 p-4 hover:border-primary-300 hover:bg-primary-50/50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-slate-800 text-sm">{s.patientName}</p>
                  <Badge tone={s.status === 'Under Review' ? 'info' : 'warning'}>{s.status}</Badge>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {s.region} · {s.date} · logged {s.duration}
                </p>
                <div className="mt-2">
                  <SeverityBar value={s.severity} />
                </div>
              </button>
            ))}
            {pending.length === 0 && (
              <p className="text-sm text-slate-500 py-4 text-center">Queue is clear.</p>
            )}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Today's schedule</h2>
            <button onClick={() => onNavigate('schedule')} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              Manage
            </button>
          </div>
          <div className="space-y-3">
            {upcoming.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-600 flex flex-col items-center justify-center text-[10px] font-bold leading-none shrink-0">
                  <Activity className="h-3 w-3 mb-0.5" />
                  {a.mode === 'Video' ? 'VIDEO' : 'VISIT'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{a.patientName}</p>
                  <p className="text-xs text-slate-500 truncate">{a.reason}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-slate-800">{a.time}</p>
                  <p className="text-xs text-slate-500">{a.date}</p>
                </div>
              </div>
            ))}
            {upcoming.length === 0 && (
              <p className="text-sm text-slate-500 py-4 text-center">No upcoming visits.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
