import { useState } from 'react';
import { Activity, CheckCircle2, Info } from 'lucide-react';
import { currentPatient } from '../../data/demoData';
import { addSymptom } from '../../data/store';
import { DemoBanner, PageHeader } from '../../components/ui';

const regions = [
  'Head',
  'Eyes / Ears',
  'Throat',
  'Chest',
  'Abdomen',
  'Lower back',
  'Arms / Legs',
  'Skin',
  'Other',
];

const severityLabels: Record<number, string> = {
  1: 'Very mild',
  2: 'Mild',
  3: 'Moderate',
  4: 'Severe',
  5: 'Very severe',
};

export function SymptomForm() {
  const [region, setRegion] = useState('');
  const [severity, setSeverity] = useState(3);
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!region || !duration.trim() || !description.trim()) {
      setError('Please fill in all fields before submitting.');
      return;
    }
    setError('');
    addSymptom({
      patientId: currentPatient.id,
      patientName: currentPatient.name,
      date: new Date().toISOString().slice(0, 10),
      region,
      severity: severity as 1 | 2 | 3 | 4 | 5,
      duration: duration.trim(),
      description: description.trim(),
    });
    setSubmitted(true);
    setRegion('');
    setSeverity(3);
    setDuration('');
    setDescription('');
  };

  return (
    <>
      <PageHeader
        title="Log Symptoms"
        subtitle="Submit a symptom log for your care team to review. This is a demo — nothing is sent to a real clinic."
      />

      <div className="max-w-2xl">
        <DemoBanner label="The triage note shown after submitting is a scripted example and is not a diagnosis." />

        {submitted && (
          <div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4 animate-fade-in-up">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-green-800">Symptom log submitted</p>
                <p className="text-green-700 mt-1">
                  Your entry now appears in your history and in the doctor's review queue.
                </p>
                <div className="mt-3 rounded-lg bg-white border border-green-200 px-3 py-2.5 text-xs text-slate-600">
                  <span className="demo-tag mr-2">Demo AI triage</span>
                  <span>
                    LOW PRIORITY — entry logged for routine review within 2 business days. Scripted
                    example only; if this were a real concern, contact your clinician.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-6 mt-4 space-y-5">
          <div>
            <label className="label" htmlFor="region">Body region</label>
            <select id="region" value={region} onChange={(e) => setRegion(e.target.value)} className="input">
              <option value="">Select a region...</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="severity">
              Severity — <span className="normal-case font-medium text-slate-600">{severityLabels[severity]}</span>
            </label>
            <input
              id="severity"
              type="range"
              min={1}
              max={5}
              step={1}
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="w-full accent-primary-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="duration">How long has this been going on?</label>
            <input
              id="duration"
              className="input"
              placeholder="e.g. 3 days, 1 week"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div>
            <label className="label" htmlFor="description">Describe what you're experiencing</label>
            <textarea
              id="description"
              rows={5}
              className="input resize-none"
              placeholder="Describe the symptoms, what makes them better or worse, and anything else relevant..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {error && (
            <p className="text-sm text-error-dark bg-error-light rounded-lg px-3 py-2">{error}</p>
          )}

          <button type="submit" className="btn-primary w-full sm:w-auto">
            <Activity className="h-4 w-4" /> Submit symptom log
          </button>
        </form>

        <div className="mt-4 flex items-start gap-2 text-xs text-slate-500">
          <Info className="h-4 w-4 shrink-0 mt-0.5" />
          <p>
            If you are experiencing a real medical emergency, contact emergency services
            immediately. This prototype stores data in memory only and resets on reload.
          </p>
        </div>
      </div>
    </>
  );
}
