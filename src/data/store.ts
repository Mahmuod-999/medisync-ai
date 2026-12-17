import { useSyncExternalStore } from 'react';
import type {
  AdminUser,
  Appointment,
  DoctorProfile,
  MedicalDocument,
  SymptomSubmission,
} from '../types';
import {
  doctors as initialDoctors,
  initialAppointments,
  initialDocuments,
  initialSymptoms,
  initialUsers,
} from './demoData';

interface StoreState {
  symptoms: SymptomSubmission[];
  documents: MedicalDocument[];
  appointments: Appointment[];
  users: AdminUser[];
  doctors: DoctorProfile[];
}

let state: StoreState = {
  symptoms: initialSymptoms,
  documents: initialDocuments,
  appointments: initialAppointments,
  users: initialUsers,
  doctors: initialDoctors,
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

function set(partial: Partial<StoreState>) {
  state = { ...state, ...partial };
  notify();
}

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

let nextId = 100;
export function makeId(prefix: string) {
  nextId += 1;
  return `${prefix}-${nextId}`;
}

export function addSymptom(s: Omit<SymptomSubmission, 'id' | 'status'>) {
  const entry: SymptomSubmission = { ...s, id: makeId('s'), status: 'Pending Review' };
  set({ symptoms: [entry, ...state.symptoms] });
}

export function updateSymptomStatus(id: string, status: SymptomSubmission['status']) {
  set({
    symptoms: state.symptoms.map((s) => (s.id === id ? { ...s, status } : s)),
  });
}

export function addDocument(d: Omit<MedicalDocument, 'id' | 'uploadedAt' | 'status'>) {
  const entry: MedicalDocument = {
    ...d,
    id: makeId('doc'),
    uploadedAt: new Date().toISOString().slice(0, 10),
    status: 'Processing',
  };
  set({ documents: [entry, ...state.documents] });
  window.setTimeout(() => {
    set({
      documents: state.documents.map((doc) =>
        doc.id === entry.id ? { ...doc, status: 'Processed' as const } : doc,
      ),
    });
  }, 2500);
}

export function removeDocument(id: string) {
  set({ documents: state.documents.filter((d) => d.id !== id) });
}

export function addAppointment(a: Omit<Appointment, 'id' | 'status' | 'patientId' | 'patientName'>) {
  const entry: Appointment = {
    ...a,
    id: makeId('a'),
    status: 'Pending',
    patientId: 'p-001',
    patientName: 'Sarah Mitchell',
  };
  set({ appointments: [entry, ...state.appointments] });
}

export function updateAppointmentStatus(id: string, status: Appointment['status']) {
  set({
    appointments: state.appointments.map((a) =>
      a.id === id ? { ...a, status } : a,
    ),
  });
}

export function setUserStatus(id: string, status: AdminUser['status']) {
  set({ users: state.users.map((u) => (u.id === id ? { ...u, status } : u)) });
}

export function updateDoctor(id: string, updates: Partial<Omit<DoctorProfile, 'id'>>) {
  set({
    doctors: state.doctors.map((d) => (d.id === id ? { ...d, ...updates } : d)),
  });
}
