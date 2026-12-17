import { useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { useStore } from '../../data/store';
import { DemoBanner, PageHeader } from '../../components/ui';

export function ConsultationSummary() {
  const { symptoms, documents, appointments } = useStore();
  const [patientId, setPatientId] = useState('p-002');
  const [summary, setSummary] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const patients = ['p-001', 'p-002', 'p-003', 'p-004', 'p-005', 'p-006'];
  const names: Record<string, string> = {
    'p-001': 'Sarah Mitchell',
    'p-002': 'James Carter',
    'p-003': 'Priya Raman',
    'p-004': 'Daniel Osei',
    'p-005': 'Elena Vasquez',
    'p-006': 'Tom Becker',
  };

  const generate = () => {
    setGenerating(true);
    setSummary(null);
    window.setTimeout(() => {
      const pSymptoms = symptoms.filter((s) => s.patientId === patientId);
      const pDocs = documents.filter((d) => d.patientId === patientId);
      const pAppts = appointments.filter((a) => a.patientId === patientId);
      const avg =
        pSymptoms.length > 0
          ? (pSymptoms.reduce((acc, s) => acc + s.severity, 0) / pSymptoms.length).toFixed(1)
          : 'n/a';
      setSummary(
        [
          `DEMO — SIMULATED CONSULTATION SUMMARY for ${names[patientId]} (fictional patient)`,
          '',
          `Symptom logs on file: ${pSymptoms.length} (average simulated severity ${avg}/5).`,
          pSymptoms[0]
            ? `Most recent entry (${pSymptoms[0].date}, ${pSymptoms[0].region}): "${pSymptoms[0].description}"`
            : 'No recent symptom entries.',
          '',
          `Documents available: ${pDocs.length ? pDocs.map((d) => d.name).join(', ') : 'none'}.`,
          `Visit history: ${pAppts.length} recorded appointment(s), most recent ${pAppts[0]?.date ?? 'n/a'}.`,
          '',
          'Simulated talking points for the consultation: review symptom timeline, confirm medication adherence, and schedule a follow-up window.',
          '',
          'This summary is assembled from fictional demo data with a fixed template. It is not a diagnosis and must not be used for real clinical decisions.',
        ].join('\n'),
      );
      setGenerating(false);
    }, 1800);
  };

  return (
    <>
      <PageHeader
        title="AI Consultation Summary"
        subtitle="Generate a simulated pre-visit summary from a patient's demo record."
      />

      <div className="max-w-2xl space-y-4">
        <DemoBanner label="The generated summary is a template filled with fictional data — never a real clinical analysis." />

        <div className="card p-5 space-y-4">
          <div>
            <label className="label" htmlFor="patient">Patient</label>
            <select
              id="patient"
              value={patientId}
              onChange={(e) => {
                setPatientId(e.target.value);
                setSummary(null);
              }}
              className="input"
            >
              {patients.map((id) => (
                <option key={id} value={id}>{names[id]}</option>
              ))}
            </select>
          </div>
          <button onClick={generate} disabled={generating} className="btn-primary w-full sm:w-auto">
            <Sparkles className="h-4 w-4" />
            {generating ? 'Generating summary...' : 'Generate DEMO summary'}
          </button>
        </div>

        {generating && (
          <div className="card p-5 flex items-center gap-3 text-sm text-slate-500 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-accent-500" />
            Compiling demo record...
          </div>
        )}

        {summary && !generating && (
          <div className="card p-6 animate-fade-in-up">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-4 w-4 text-primary-600" />
              <h2 className="font-bold text-slate-900">Consultation Summary</h2>
              <span className="demo-tag">Demo output</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
              {summary}
            </pre>
          </div>
        )}
      </div>
    </>
  );
}
