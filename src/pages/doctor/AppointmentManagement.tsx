import { CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';
import { updateAppointmentStatus, useStore } from '../../data/store';
import { Badge, DemoBanner, EmptyState, PageHeader } from '../../components/ui';
import type { Appointment } from '../../types';

const statusTone: Record<Appointment['status'], 'success' | 'warning' | 'error' | 'info'> = {
  Scheduled: 'success',
  Pending: 'warning',
  Completed: 'info',
  Cancelled: 'error',
};

export function AppointmentManagement() {
  const { appointments } = useStore();
  const withDrChen = appointments.filter((a) => a.doctorId === 'd-001');
  const others = appointments.filter((a) => a.doctorId !== 'd-001');
  const sorted = [...withDrChen, ...others].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        title="Appointment Management"
        subtitle="Confirm, complete, or cancel visits. Dr. Chen's schedule is listed first."
      />

      <div className="max-w-3xl space-y-4">
        <DemoBanner label="Status changes update this prototype instantly but represent no real clinic system." />

        {sorted.length === 0 && (
          <div className="card">
            <EmptyState icon={<CalendarCheck className="h-5 w-5" />} title="No appointments" />
          </div>
        )}

        {sorted.map((a) => (
          <div key={a.id} className="card p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-bold text-slate-900">{a.patientName}</p>
                  <Badge tone={statusTone[a.status]}>{a.status}</Badge>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">
                  {a.date} · {a.time} · {a.mode} · {a.clinic}
                </p>
              </div>
              <p className="text-sm text-slate-600 sm:text-right">Reason: {a.reason}</p>
            </div>

            {(a.status === 'Pending' || a.status === 'Scheduled') && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {a.status === 'Pending' && (
                  <button
                    onClick={() => updateAppointmentStatus(a.id, 'Scheduled')}
                    className="btn-secondary text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Confirm
                  </button>
                )}
                <button
                  onClick={() => updateAppointmentStatus(a.id, 'Completed')}
                  className="btn-secondary text-xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark completed
                </button>
                <button
                  onClick={() => updateAppointmentStatus(a.id, 'Cancelled')}
                  className="btn-danger text-xs"
                >
                  <XCircle className="h-3.5 w-3.5" /> Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
