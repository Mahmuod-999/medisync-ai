import { Activity, CalendarCheck, FileText, HeartPulse, MessageSquare } from 'lucide-react';
import { currentPatient } from '../../data/demoData';
import { useStore } from '../../data/store';
import { Badge, PageHeader, StatCard } from '../../components/ui';

interface PatientDashboardProps {
  onNavigate: (id: string) => void;
}

export function PatientDashboard({ onNavigate }: PatientDashboardProps) {
  const { symptoms, appointments, documents } = useStore();
  const mySymptoms = symptoms.filter((s) => s.patientId === currentPatient.id);
  const myAppointments = appointments.filter((a) => a.patientId === currentPatient.id);
  const nextAppt = myAppointments
    .filter((a) => a.status === 'Scheduled' || a.status === 'Pending')
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const myDocs = documents.filter((d) => d.patientId === currentPatient.id);

  return (
    <>
      <PageHeader
        title={`Welcome back, ${currentPatient.name.split(' ')[0]}`}
        subtitle="Here is your health overview. All data on this page is fictional demo data."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<HeartPulse className="h-5 w-5" />} label="Open symptom logs" value={String(mySymptoms.filter((s) => s.status !== 'Reviewed').length)} />
        <StatCard icon={<CalendarCheck className="h-5 w-5" />} label="Upcoming visits" value={String(myAppointments.filter((a) => a.status === 'Scheduled').length)} tone="info" />
        <StatCard icon={<FileText className="h-5 w-5" />} label="Documents on file" value={String(myDocs.length)} tone="accent" />
        <StatCard icon={<Activity className="h-5 w-5" />} label="Active medications" value={String(currentPatient.medications.length)} tone="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-slate-900">Next appointment</h2>
            <button onClick={() => onNavigate('appointments')} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
              View all
            </button>
          </div>
          {nextAppt ? (
            <div className="rounded-xl bg-primary-50 border border-primary-100 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-primary-900">{nextAppt.doctorName}</p>
                  <p className="text-sm text-primary-700">{nextAppt.specialty} · {nextAppt.clinic}</p>
                </div>
                <Badge tone={nextAppt.status === 'Scheduled' ? 'success' : 'warning'}>{nextAppt.status}</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-primary-800">
                <span className="font-semibold">{nextAppt.date}</span>
                <span>{nextAppt.time}</span>
                <span>{nextAppt.mode}</span>
              </div>
              <p className="mt-2 text-sm text-primary-700">Reason: {nextAppt.reason}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No upcoming visits. Book one from the Appointments page.</p>
          )}

          <div className="mt-6">
            <h2 className="font-bold text-slate-900 mb-3">Quick actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'symptoms', label: 'Log symptoms', icon: <Activity className="h-4 w-4" /> },
                { id: 'documents', label: 'Upload document', icon: <FileText className="h-4 w-4" /> },
                { id: 'assistant', label: 'Ask AI (Demo)', icon: <MessageSquare className="h-4 w-4" /> },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => onNavigate(a.id)}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                >
                  {a.icon}
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-bold text-slate-900 mb-4">Medical overview</h2>
          <dl className="space-y-3 text-sm">
            {[
              ['Age', `${currentPatient.age}`],
              ['Blood type', currentPatient.bloodType],
              ['Height', currentPatient.height],
              ['Weight', currentPatient.weight],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-slate-500">{k}</dt>
                <dd className="font-semibold text-slate-800">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <p className="label">Allergies</p>
            <div className="flex flex-wrap gap-1.5">
              {currentPatient.allergies.length > 0 ? (
                currentPatient.allergies.map((a) => <Badge key={a} tone="error">{a}</Badge>)
              ) : (
                <span className="text-sm text-slate-500">None recorded</span>
              )}
            </div>
          </div>
          <div className="mt-4">
            <p className="label">Conditions</p>
            <div className="flex flex-wrap gap-1.5">
              {currentPatient.conditions.map((c) => (
                <Badge key={c} tone="info">{c}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-bold text-slate-900 mb-4">Current medications</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100">
                <th className="pb-2 pr-4 font-semibold">Medication</th>
                <th className="pb-2 pr-4 font-semibold">Dose</th>
                <th className="pb-2 font-semibold">Frequency</th>
              </tr>
            </thead>
            <tbody>
              {currentPatient.medications.map((m) => (
                <tr key={m.name} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-4 font-semibold text-slate-800">{m.name}</td>
                  <td className="py-3 pr-4 text-slate-600">{m.dose}</td>
                  <td className="py-3 text-slate-600">{m.frequency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
