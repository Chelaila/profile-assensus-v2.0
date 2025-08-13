import { Profile } from "./profile";

export enum AppointmentStatus {
  SCHEDULED = 'scheduled',
  CONFIRMED = 'confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
  RESCHEDULED = 'rescheduled'
}

export enum AppointmentType {
  CONSULTATION = 'consultation',
  TREATMENT = 'treatment',
  CLEANING = 'cleaning',
  EMERGENCY = 'emergency',
  FOLLOW_UP = 'follow_up',
  SURGERY = 'surgery',
  EXAMINATION = 'examination',
  OTHER = 'other'
}
export interface Appointment {
  id: number;
  dentalinkId: string;

  profileId: number;

  dentalinkPatientId?: string;

  dentalinkDoctorId?: string;

  dentalinkClinicId?: string;

  dentalinkTreatmentId?: string;

  title?: string;

  description?: string;

  appointmentType: AppointmentType;

  status: AppointmentStatus;

  scheduledAt: Date;

  estimatedDuration?: number;

  actualDuration?: number;

  startedAt?: Date;

  endedAt?: Date;

  cancelledAt?: Date;

  cancellationReason?: string;

  cancelledBy?: string; // 'patient', 'doctor', 'system', 'admin'

  reminderSent: boolean;

  reminderSentAt?: Date;

  confirmationSent: boolean;

  confirmationSentAt?: Date;

  patientNotes?: string;

  doctorNotes?: string;

  internalNotes?: string;

  cost?: number;
  insuranceCoverage?: number;
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  dentalinkData?: any; // Datos completos de Dentalink
  lastSyncAt?: Date;
  syncStatus: 'pending' | 'synced' | 'failed' | 'outdated';
  syncAttempts: number;
  lastSyncError?: string;

  // ===== VARIABLES DE SEGUIMIENTO =====  
  // trackingStatus: 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  trackingNotes?: string;
  trackingUpdatedAt?: Date;
  trackingUpdatedBy?: string;
  trackingHistory?: any[]; // Historial de cambios de seguimiento
  reminderCount: number;
  lastReminderSent?: Date;
  confirmationCount: number;
  lastConfirmationSent?: Date;
  createdAt: Date;
  updatedAt: Date;

  // ===== RELACIONES =====  
  profile: Profile;
}
