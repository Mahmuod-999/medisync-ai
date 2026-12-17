export type Role = 'patient' | 'doctor' | 'admin';

export type AppointmentStatus =
  | 'Scheduled'
  | 'Completed'
  | 'Cancelled'
  | 'Pending';

export type SymptomStatus = 'Pending Review' | 'Under Review' | 'Reviewed';

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  height: string;
  weight: string;
  email: string;
  phone: string;
  allergies: string[];
  conditions: string[];
  medications: { name: string; dose: string; frequency: string }[];
}

export interface DoctorProfile {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  clinicId: string;
  status: 'Active' | 'On Leave';
  rating: number;
  patients: number;
}

export interface Clinic {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  specialties: string[];
  status: 'Open' | 'Closed';
}

export interface SymptomSubmission {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  region: string;
  severity: 1 | 2 | 3 | 4 | 5;
  duration: string;
  description: string;
  status: SymptomStatus;
  aiTriage?: string;
}

export interface MedicalDocument {
  id: string;
  patientId: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
  status: 'Processed' | 'Processing' | 'Flagged';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  clinic: string;
  date: string;
  time: string;
  mode: 'In-Person' | 'Video';
  status: AppointmentStatus;
  reason: string;
}

export interface ChatMessage {
  id: string;
  from: 'user' | 'ai';
  text: string;
  time: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Patient' | 'Doctor' | 'Admin';
  status: 'Active' | 'Suspended';
  joined: string;
}
