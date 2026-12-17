import { useState } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '../../data/store';
import { Badge, EmptyState, PageHeader } from '../../components/ui';
import type { Appointment } from '../../types';

const statusTone: Record<Appointment['status'], 'success' | 'warning' | 'error' | 'info'> = {
  Scheduled: 'success',
  Pending: 'warning',
  Completed: 'info',
  Cancelled: 'error',
};

const filters = ['All', 'Scheduled', 'Pending', 'Completed', 'Cancelled'] as const;

export function AppointmentOverview() {
  const { appointments } = useStore();
  const [status, setStatus] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = appointments
    .filter((a) => status === 'All' || a.status === status)
    .filter(
      (a) =>
        a.patientName.toLowerCase().includes(query.toLowerCase()) ||
        a.doctorName.toLowerCase().includes(query.toLowerCase()),
    )
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        title="Appointment Overview"
        subtitle="All bookings across the platform. Demo data — read-only."
        action={
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search patient or doctor..."
              className="input pl-9 sm:w-64"
              aria-label="Search appointments"
            />
          </div>
        }
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setStatus(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              status === f
                ? 'bg-primary-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-300 hover:text-primary-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={<Search className="h-5 w-5" />} title="No appointments match" hint="Try a different filter or search." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100 bg-slate-50/60">
                  <th className="px-5 py-3 font-semibold">Patient</th>
                  <th className="px-5 py-3 font-semibold">Doctor</th>
                  <th className="px-5 py-3 font-semibold hidden md:table-cell">Clinic</th>
                  <th className="px-5 py-3 font-semibold">When</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="px-5 py-3.5 font-semibold text-slate-800">{a.patientName}</td>
                    <td className="px-5 py-3.5 text-slate-600">{a.doctorName}</td>
                    <td className="px-5 py-3.5 text-slate-600 hidden md:table-cell">{a.clinic}</td>
                    <td className="px-5 py-3.5 text-slate-600">
                      {a.date} · {a.time}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={statusTone[a.status]}>{a.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
