import { useState } from 'react';
import { Building2, MapPin, Pencil, Phone, Plus, Star, Stethoscope } from 'lucide-react';
import { clinics } from '../../data/demoData';
import { updateDoctor, useStore } from '../../data/store';
import { Badge, PageHeader } from '../../components/ui';
import type { DoctorProfile } from '../../types';

export function DoctorClinicManagement() {
  const { doctors } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [toast, setToast] = useState('');
  const [viewing, setViewing] = useState<DoctorProfile | null>(null);
  const [editing, setEditing] = useState<DoctorProfile | null>(null);
  const [formError, setFormError] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 3500);
  };

  return (
    <>
      <PageHeader
        title="Doctors & Clinics"
        subtitle="Directory of demo providers and facilities. Click a card to view details or edit."
        action={
          <button className="btn-primary" onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" /> Add provider (demo)
          </button>
        }
      />

      <div className="space-y-6">
        {toast && (
          <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 animate-fade-in-up">
            {toast}
          </div>
        )}

        <section>
          <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <Stethoscope className="h-4 w-4 text-primary-600" /> Doctors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {doctors.map((d) => {
              const clinic = clinics.find((c) => c.id === d.clinicId);
              return (
                <button
                  key={d.id}
                  onClick={() => setViewing(d)}
                  className="card p-5 text-left hover:border-primary-300 hover:shadow-card-hover transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                        {d.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{d.name}</p>
                        <p className="text-xs text-slate-500">{d.specialty}</p>
                      </div>
                    </div>
                    <Badge tone={d.status === 'Active' ? 'success' : 'warning'}>{d.status}</Badge>
                  </div>
                  <div className="mt-4 space-y-1.5 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-slate-400" /> {clinic?.name ?? 'Unassigned'}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 text-amber-400" /> {d.rating} · {d.patients} patients
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-slate-400" /> {d.phone}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFormError('');
                        setEditing(d);
                      }}
                      className="btn-secondary text-xs px-3 py-1.5"
                    >
                      <Pencil className="h-3 w-3" /> Edit
                    </button>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 px-2">
                      View Details
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary-600" /> Clinics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {clinics.map((c) => (
              <div key={c.id} className="card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" /> {c.address}, {c.city}
                    </p>
                  </div>
                  <Badge tone={c.status === 'Open' ? 'success' : 'error'}>{c.status}</Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.specialties.map((s) => (
                    <Badge key={s} tone="info">{s}</Badge>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" /> {c.phone}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {viewing && !editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setViewing(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                  {viewing.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{viewing.name}</h3>
                  <Badge tone={viewing.status === 'Active' ? 'success' : 'warning'}>{viewing.status}</Badge>
                </div>
              </div>
              <button onClick={() => setViewing(null)} className="h-8 w-8 rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Close">✕</button>
            </div>
            <dl className="mt-5 space-y-2.5 text-sm">
              {[['Email', viewing.email], ['Phone', viewing.phone], ['Specialty', viewing.specialty], ['Clinic', clinics.find((c) => c.id === viewing.clinicId)?.name ?? '—'], ['Status', viewing.status]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-semibold text-slate-800 text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setViewing(null)} className="btn-ghost">Close</button>
              <button onClick={() => setEditing(viewing)} className="btn-primary">
                <Pencil className="h-4 w-4" /> Edit Doctor
              </button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setEditing(null)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up max-h-[90vh] overflow-y-auto">
            <h3 className="font-bold text-slate-900 mb-4">Edit Doctor</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const name = String(fd.get('name')).trim();
                const email = String(fd.get('email')).trim();
                const phone = String(fd.get('phone')).trim();
                const specialty = String(fd.get('specialty')).trim();
                const clinicId = String(fd.get('clinicId'));
                const status = String(fd.get('status')) as DoctorProfile['status'];
                if (!name || !email || !phone || !specialty) {
                  setFormError('All fields are required.');
                  return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                  setFormError('Please enter a valid email address.');
                  return;
                }
                if (!/^[+]?[\d\s().-]{7,20}$/.test(phone)) {
                  setFormError('Please enter a valid phone number.');
                  return;
                }
                updateDoctor(editing.id, { name, email, phone, specialty, clinicId, status });
                setFormError('');
                setEditing(null);
                setViewing(null);
                showToast('Doctor details updated — the change is reflected across the platform.');
 }}
              className="space-y-3"
            >
              {([['name', 'Full name', 'text', 'text'], ['email', 'Email', 'text', 'email'], ['phone', 'Phone number', 'text', 'tel'], ['specialty', 'Medical specialty', 'text', 'text']] as const).map(([field, label, type, inputMode]) => (
                <div key={field}>
                  <label className="label" htmlFor={`edit-${field}`}>{label}</label>
                  <input id={`edit-${field}`} name={field} type={type} inputMode={inputMode} defaultValue={editing[field]} className="input" />
                </div>
              ))}
              <div>
                <label className="label" htmlFor="edit-clinicId">Clinic</label>
                <select id="edit-clinicId" name="clinicId" defaultValue={editing.clinicId} className="input">
                  {clinics.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="edit-status">Account status</label>
                <select id="edit-status" name="status" defaultValue={editing.status} className="input">
                  <option>Active</option>
                  <option>On Leave</option>
                </select>
              </div>
              {formError && <p className="text-sm text-error-dark bg-error-light rounded-lg px-3 py-2">{formError}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditing(null)} className="btn-ghost">Cancel</button>
                <button type="submit" className="btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up">
            <h3 className="font-bold text-slate-900 mb-2">Add provider</h3>
            <p className="text-sm text-slate-600">
              This prototype keeps the provider registry read-only — in a production build this
              would open a full intake form wired to a real database.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setShowAdd(false)} className="btn-ghost">Close</button>
              <button
                onClick={() => {
                  setShowAdd(false);
                  showToast('Demo notice: provider registry is read-only in this prototype.');
                }}
                className="btn-primary"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
