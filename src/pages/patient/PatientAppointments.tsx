import { useState } from 'react';
import { CalendarPlus, CheckCircle2, Clock } from 'lucide-react';
import { clinics, currentPatient } from '../../data/demoData';
import { addAppointment, updateAppointmentStatus, useStore } from '../../data/store';
import { Badge, DemoBanner, EmptyState, Modal, PageHeader } from '../../components/ui';
import type { Appointment } from '../../types';

const statusTone: Record<Appointment['status'], 'success' | 'warning' | 'error' | 'info'> = {
  Scheduled: 'success',
  Pending: 'warning',
  Completed: 'info',
  Cancelled: 'error',
};

const times = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

export function PatientAppointments() {
  const { appointments, doctors } = useStore();
  const [booking, setBooking] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const [doctorId, setDoctorId] = useState(doctors[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState(times[0]);
  const [mode, setMode] = useState<'In-Person' | 'Video'>('In-Person');
  const [reason, setReason] = useState('');
  const [formError, setFormError] = useState('');

  const mine = appointments
    .filter((a) => a.patientId === currentPatient.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const doctor = doctors.find((d) => d.id === doctorId)!;
    if (!date || !reason.trim()) {
      setFormError('Please choose a date and describe the reason for your visit.');
      return;
    }
    addAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      clinic: clinics.find((c) => c.id === doctor.clinicId)?.name ?? 'Northside Family Health',
      date,
      time,
      mode,
      reason: reason.trim(),
    });
    setBooking(false);
    setDate('');
    setReason('');
    setFormError('');
    setToast('Appointment request sent — it now shows as Pending until the clinic confirms.');
    window.setTimeout(() => setToast(''), 4000);
  };

  return (
    <>
      <PageHeader
        title="Appointments"
        subtitle="Book visits and review your history with demo doctors and clinics."
        action={
          <button onClick={() => setBooking(true)} className="btn-primary">
            <CalendarPlus className="h-4 w-4" /> Book appointment
          </button>
        }
      />

      <div className="max-w-3xl space-y-4">
        {toast && (
          <div className="flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-800 animate-fade-in-up">
            <CheckCircle2 className="h-4 w-4" /> {toast}
          </div>
        )}

        <DemoBanner label="Scheduling is simulated. Booked visits update instantly within this prototype only." />

        {mine.length === 0 ? (
          <div className="card">
            <EmptyState
              icon={<Clock className="h-5 w-5" />}
              title="No appointments yet"
              hint="Use the Book appointment button to create your first demo visit."
            />
          </div>
        ) : (
          mine.map((a) => (
            <div key={a.id} className="card p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900">{a.doctorName}</p>
                    <Badge tone={statusTone[a.status]}>{a.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {a.specialty} · {a.clinic}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-semibold text-slate-800">{a.date}</p>
                  <p className="text-sm text-slate-500">
                    {a.time} · {a.mode}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600 border-t border-slate-100 pt-3">
                Reason: {a.reason}
              </p>
              {a.status === 'Pending' && (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => {
                      setConfirmId(a.id);
                    }}
                    className="btn-secondary text-xs px-3 py-1.5"
                  >
                    Simulate clinic confirmation
                  </button>
                  <button
                    onClick={() => updateAppointmentStatus(a.id, 'Cancelled')}
                    className="btn-danger text-xs px-3 py-1.5"
                  >
                    Cancel request
                  </button>
                </div>
              )}
              {a.status === 'Scheduled' && (
                <div className="mt-3">
                  <button
                    onClick={() => updateAppointmentStatus(a.id, 'Cancelled')}
                    className="btn-danger text-xs px-3 py-1.5"
                  >
                    Cancel appointment
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Modal open={booking} onClose={() => setBooking(false)} title="Book an appointment">
        <form onSubmit={handleBook} className="space-y-4">
          <div>
            <label className="label" htmlFor="doctor">Doctor</label>
            <select id="doctor" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} className="input">
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.specialty}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="date">Date</label>
              <input id="date" type="date" value={date} min={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} className="input" />
            </div>
            <div>
              <label className="label" htmlFor="time">Time</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)} className="input">
                {times.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Visit type</label>
            <div className="grid grid-cols-2 gap-2">
              {(['In-Person', 'Video'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    mode === m
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label" htmlFor="reason">Reason for visit</label>
            <textarea
              id="reason"
              rows={3}
              className="input resize-none"
              placeholder="e.g. Follow-up on symptom log"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          {formError && (
            <p className="text-sm text-error-dark bg-error-light rounded-lg px-3 py-2">{formError}</p>
          )}
          <button type="submit" className="btn-primary w-full">Request appointment</button>
        </form>
      </Modal>

      <Modal open={!!confirmId} onClose={() => setConfirmId(null)} title="Simulate clinic confirmation">
        <p className="text-sm text-slate-600">
          In a real system the clinic would confirm your request. This demo lets you simulate that
          step to see the full workflow.
        </p>
        <div className="mt-5 flex gap-3 justify-end">
          <button onClick={() => setConfirmId(null)} className="btn-ghost">Keep as pending</button>
          <button
            onClick={() => {
              if (confirmId) updateAppointmentStatus(confirmId, 'Scheduled');
              setConfirmId(null);
            }}
            className="btn-primary"
          >
            Confirm as clinic
          </button>
        </div>
      </Modal>
    </>
  );
}
