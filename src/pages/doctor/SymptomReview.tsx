import { CheckCircle2, Eye } from 'lucide-react';
import { updateSymptomStatus, useStore } from '../../data/store';
import { Badge, DemoBanner, EmptyState, PageHeader, SeverityBar } from '../../components/ui';

export function SymptomReview() {
  const { symptoms } = useStore();
  const queue = [...symptoms].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        title="Review Symptom Logs"
        subtitle="Submitted patient logs with simulated AI triage notes. Fictional data only."
      />

      <div className="max-w-3xl space-y-4">
        <DemoBanner label="AI triage notes are scripted placeholders. They are not diagnostic and must not guide real care." />

        {queue.length === 0 && (
          <div className="card">
            <EmptyState icon={<Eye className="h-5 w-5" />} title="No symptom logs" />
          </div>
        )}

        {queue.map((s) => (
          <div key={s.id} className="card p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-bold text-slate-900">{s.patientName}</p>
                  <Badge tone={s.status === 'Reviewed' ? 'success' : s.status === 'Under Review' ? 'info' : 'warning'}>
                    {s.status}
                  </Badge>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">
                  {s.region} · {s.date} · duration {s.duration}
                </p>
              </div>
              <SeverityBar value={s.severity} />
            </div>

            <p className="mt-3 text-sm text-slate-700 bg-slate-50 rounded-xl px-4 py-3 leading-relaxed">
              {s.description}
            </p>

            {s.aiTriage && (
              <div className="mt-3 rounded-xl bg-accent-50 border border-accent-200 px-4 py-3">
                <span className="demo-tag mb-1">Demo AI triage</span>
                <p className="text-sm text-accent-800">{s.aiTriage}</p>
              </div>
            )}

            <div className="mt-4 flex gap-2">
              {s.status === 'Pending Review' && (
                <button
                  onClick={() => updateSymptomStatus(s.id, 'Under Review')}
                  className="btn-secondary text-xs"
                >
                  <Eye className="h-3.5 w-3.5" /> Start review
                </button>
              )}
              {s.status !== 'Reviewed' && (
                <button
                  onClick={() => updateSymptomStatus(s.id, 'Reviewed')}
                  className="btn-primary text-xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark reviewed
                </button>
              )}
              {s.status === 'Reviewed' && (
                <p className="text-xs text-green-700 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Review complete
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
