import { Building2, CalendarCheck, Stethoscope, Users } from 'lucide-react';
import { useStore } from '../../data/store';
import { Badge, PageHeader, StatCard } from '../../components/ui';

export function AdminDashboard() {
  const { users, appointments, symptoms, documents } = useStore();
  const counts = {
    patients: users.filter((u) => u.role === 'Patient').length,
    doctors: users.filter((u) => u.role === 'Doctor').length,
    admins: users.filter((u) => u.role === 'Admin').length,
  };
  const byStatus = ['Scheduled', 'Pending', 'Completed', 'Cancelled'].map((st) => ({
    status: st,
    count: appointments.filter((a) => a.status === st).length,
  }));
  const maxCount = Math.max(...byStatus.map((b) => b.count), 1);

  return (
    <>
      <PageHeader
        title="Platform Overview"
        subtitle="Demo statistics across the fictional MediSync deployment."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Users className="h-5 w-5" />} label="Total users" value={String(users.length)} />
        <StatCard icon={<Stethoscope className="h-5 w-5" />} label="Doctors" value={String(counts.doctors)} tone="info" />
        <StatCard icon={<CalendarCheck className="h-5 w-5" />} label="Appointments" value={String(appointments.length)} tone="accent" />
        <StatCard icon={<Building2 className="h-5 w-5" />} label="Symptom logs" value={String(symptoms.length)} tone="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-2">
          <h2 className="font-bold text-slate-900 mb-4">Appointments by status</h2>
          <div className="space-y-4">
            {byStatus.map((b) => (
              <div key={b.status}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-600">{b.status}</span>
                  <span className="font-semibold text-slate-800">{b.count}</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      b.status === 'Scheduled'
                        ? 'bg-green-500'
                        : b.status === 'Pending'
                          ? 'bg-amber-400'
                          : b.status === 'Completed'
                            ? 'bg-sky-500'
                            : 'bg-red-400'
                    }`}
                    style={{ width: `${(b.count / maxCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-100 text-center">
            <div>
              <p className="text-2xl font-bold text-slate-900">{counts.patients}</p>
              <p className="text-xs text-slate-500 font-medium">Patients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{counts.admins}</p>
              <p className="text-xs text-slate-500 font-medium">Admins</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{documents.length}</p>
              <p className="text-xs text-slate-500 font-medium">Documents</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-bold text-slate-900 mb-4">Recent activity</h2>
          <ul className="space-y-3.5">
            {symptoms.slice(0, 5).map((s) => (
              <li key={s.id} className="flex gap-3 text-sm">
                <span className="h-2 w-2 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                <div>
                  <p className="text-slate-700">
                    <strong>{s.patientName}</strong> logged {s.region.toLowerCase()} symptoms
                  </p>
                  <p className="text-xs text-slate-400">{s.date}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-accent-50 border border-accent-200 px-3 py-2.5 text-xs text-accent-700">
            All activity shown is fictional demo data generated for this prototype.
          </div>
        </div>
      </div>
    </>
  );
}
