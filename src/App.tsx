import { useState } from 'react';
import {
  Activity,
  Bot,
  CalendarDays,
  CalendarCheck,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Stethoscope,
  Building2,
  Users,
  BarChart3,
  UserRound,
  HeartPulse,
} from 'lucide-react';
import type { NavItem } from './components/AppShell';
import { AppShell } from './components/AppShell';
import { RoleSelect } from './pages/RoleSelect';
import { PatientDashboard } from './pages/patient/PatientDashboard';
import { SymptomForm } from './pages/patient/SymptomForm';
import { MedicalRecords } from './pages/patient/MedicalRecords';
import { PatientAssistant } from './pages/patient/PatientAssistant';
import { PatientAppointments } from './pages/patient/PatientAppointments';
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { PatientList } from './pages/doctor/PatientList';
import { SymptomReview } from './pages/doctor/SymptomReview';
import { ConsultationSummary } from './pages/doctor/ConsultationSummary';
import { AppointmentManagement } from './pages/doctor/AppointmentManagement';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagement } from './pages/admin/UserManagement';
import { DoctorClinicManagement } from './pages/admin/DoctorClinicManagement';
import { AppointmentOverview } from './pages/admin/AppointmentOverview';
import type { Role } from './types';

const portalConfig: Record<
  Role,
  { roleName: string; userName: string; userMeta: string; nav: NavItem[] }
> = {
  patient: {
    roleName: 'Patient Portal',
    userName: 'Sarah Mitchell',
    userMeta: 'Patient ID: P-001',
    nav: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
      { id: 'symptoms', label: 'Log Symptoms', icon: <Activity className="h-4 w-4" /> },
      { id: 'documents', label: 'Medical Records', icon: <FileText className="h-4 w-4" /> },
      { id: 'assistant', label: 'AI Assistant', icon: <Bot className="h-4 w-4" /> },
      { id: 'appointments', label: 'Appointments', icon: <CalendarDays className="h-4 w-4" /> },
    ],
  },
  doctor: {
    roleName: 'Doctor Portal',
    userName: 'Dr. Amara Chen',
    userMeta: 'Internal Medicine',
    nav: [
      { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
      { id: 'patients', label: 'Patients', icon: <UserRound className="h-4 w-4" /> },
      { id: 'review', label: 'Review Logs', icon: <ClipboardList className="h-4 w-4" /> },
      { id: 'summary', label: 'AI Summary', icon: <Bot className="h-4 w-4" /> },
      { id: 'schedule', label: 'Appointments', icon: <CalendarCheck className="h-4 w-4" /> },
    ],
  },
  admin: {
    roleName: 'Admin Portal',
    userName: 'Noah Fields',
    userMeta: 'Platform Administrator',
    nav: [
      { id: 'dashboard', label: 'Statistics', icon: <BarChart3 className="h-4 w-4" /> },
      { id: 'users', label: 'User Management', icon: <Users className="h-4 w-4" /> },
      { id: 'providers', label: 'Doctors & Clinics', icon: <Stethoscope className="h-4 w-4" /> },
      { id: 'appointments', label: 'Appointments', icon: <CalendarCheck className="h-4 w-4" /> },
      { id: 'clinics', label: 'Clinic Directory', icon: <Building2 className="h-4 w-4" /> },
    ],
  },
};

export default function App() {
  const [role, setRole] = useState<Role | null>(null);
  const [page, setPage] = useState('dashboard');

  if (!role) {
    return <RoleSelect onEnter={(r) => { setRole(r); setPage('dashboard'); }} />;
  }

  const config = portalConfig[role];

  const renderPage = () => {
    if (role === 'patient') {
      switch (page) {
        case 'symptoms':
          return <SymptomForm />;
        case 'documents':
          return <MedicalRecords />;
        case 'assistant':
          return <PatientAssistant />;
        case 'appointments':
          return <PatientAppointments />;
        default:
          return <PatientDashboard onNavigate={setPage} />;
      }
    }
    if (role === 'doctor') {
      switch (page) {
        case 'patients':
          return <PatientList />;
        case 'review':
          return <SymptomReview />;
        case 'summary':
          return <ConsultationSummary />;
        case 'schedule':
          return <AppointmentManagement />;
        default:
          return <DoctorDashboard onNavigate={setPage} />;
      }
    }
    switch (page) {
      case 'users':
        return <UserManagement />;
      case 'providers':
      case 'clinics':
        return <DoctorClinicManagement />;
      case 'appointments':
        return <AppointmentOverview />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <AppShell
      role={role}
      roleName={config.roleName}
      userName={config.userName}
      userMeta={config.userMeta}
      nav={config.nav}
      active={page}
      onNavigate={setPage}
      onExit={() => setRole(null)}
    >
      <div key={`${role}-${page}`} className="animate-fade-in-up">
        {renderPage()}
      </div>
    </AppShell>
  );
}
