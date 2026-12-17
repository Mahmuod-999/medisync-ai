import { useState } from 'react';
import { ArrowLeft, Mail, Phone, Search, Stethoscope } from 'lucide-react';
import { allPatients } from '../../data/demoData';
import { useStore } from '../../data/store';
import { Badge, EmptyState, PageHeader, SeverityBar } from '../../components/ui';

export function PatientList() {
  const { symptoms, documents, appointments } = useStore();
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = allPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.conditions.some((c) => c.toLowerCase().includes(query.toLowerCase())),
  );

  const selected = allPatients.find((p) => p.id === selectedId);

  if (selected) {
    const patientSymptoms = symptoms.filter((s) => s.patientId === selected.id);
    const patientDocs = documents.filter((d) => d.patientId === selected.id);
    const patientAppts = appointments.filter((a) => a.patientId === selected.id);
    return (
      <>
        <button
          onClick={() => setSelectedId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Back to patient list
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xl font-bold">
                {selected.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <h2 className="font-bold text-slate-900">{selected.name}</h2>
                <p className="text-sm text-slate-500">
                  {selected.age} yrs · {selected.gender} · {selected.bloodType}
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-2.5 text-sm">
              <p className="flex items-center gap-2 text-slate-600">
                <Mail className="h-4 w-4 text-slate-400" /> {selected.email}
              </p>
              <p className="flex items-center gap-2 text-slate-600">
                <Phone className="h-4 w-4 text-slate-400" /> {selected.phone}
              </p>
              <p className="flex items-center gap-2 text-slate-600">
                <Stethoscope className="h-4 w-4 text-slate-400" /> {selected.height} · {selected.weight}
              </p>
            </div>
            <div className="mt-5">
              <p className="label">Allergies</p>
              <div className="flex flex-wrap gap-1.5">
                {selected.allergies.length > 0 ? (
                  selected.allergies.map((a) => <Badge key={a} tone="error">{a}</Badge>)
                ) : (
                  <span className="text-sm text-slate-500">None recorded</span>
                )}
              </div>
            </div>
            <div className="mt-4">
              <p className="label">Conditions</p>
              <div className="flex flex-wrap gap-1.5">
                {selected.conditions.map((c) => (
                  <Badge key={c} tone="info">{c}</Badge>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <p className="label">Medications</p>
              <ul className="space-y-1.5 text-sm text-slate-700">
                {selected.medications.map((m) => (
                  <li key={m.name}>
                    <span className="font-semibold">{m.name}</span> {m.dose} — {m.frequency}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="card p-5">
              <h3 className="font-bold text-slate-900 mb-3">Symptom logs</h3>
              {patientSymptoms.length === 0 ? (
                <p className="text-sm text-slate-500">No symptom logs on file.</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {patientSymptoms.map((s) => (
                    <li key={s.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-slate-800 text-sm">
                          {s.region} · {s.date}
                        </p>
                        <Badge tone={s.status === 'Reviewed' ? 'success' : 'warning'}>{s.status}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{s.description}</p>
                      <div className="mt-2"><SeverityBar value={s.severity} /></div>
                      {s.aiTriage && (
                        <p className="mt-2 text-xs text-accent-700 bg-accent-50 border border-accent-200 rounded-lg px-2.5 py-1.5">
                          {s.aiTriage}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="card p-5">
              <h3 className="font-bold text-slate-900 mb-3">Documents & visits</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="label">Documents</p>
                  {patientDocs.length === 0 ? (
                    <p className="text-slate-500">None</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {patientDocs.map((d) => (
                        <li key={d.id} className="flex items-center justify-between gap-2">
                          <span className="truncate text-slate-700">{d.name}</span>
                          <Badge tone={d.status === 'Processed' ? 'success' : 'warning'}>{d.status}</Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  <p className="label">Visits</p>
                  {patientAppts.length === 0 ? (
                    <p className="text-slate-500">None</p>
                  ) : (
                    <ul className="space-y-1.5">
                      {patientAppts.map((a) => (
                        <li key={a.id} className="text-slate-700">
                          {a.date} · {a.doctorName} · {a.status}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Patients"
        subtitle="Select a patient to view their full fictional record."
        action={
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search patients..."
              className="input pl-9 sm:w-64"
              aria-label="Search patients"
            />
          </div>
        }
      />

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={<Search className="h-5 w-5" />} title="No matches" hint="Try a different name or condition." />
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((p) => {
              const openLogs = symptoms.filter(
                (s) => s.patientId === p.id && s.status !== 'Reviewed',
              ).length;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => setSelectedId(p.id)}
                    className="w-full flex items-center gap-4 px-5 py-4 hover:bg-primary-50/50 transition-colors text-left"
                  >
                    <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold shrink-0">
                      {p.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-500 truncate">
                        {p.age} yrs · {p.conditions.join(', ') || 'No conditions recorded'}
                      </p>
                    </div>
                    {openLogs > 0 && (
                      <Badge tone="warning">
                        {openLogs} open log{openLogs > 1 ? 's' : ''}
                      </Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
