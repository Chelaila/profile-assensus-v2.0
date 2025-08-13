// Interfaces de detalles de cita

import type { DentalinkAppointment } from './appointments'

export interface AppointmentResponse {
  success: boolean;
  message: string;
  appointment: DentalinkAppointment | null;
}

export interface UpdateAppointmentRequest {
  id_estado?: number;
  duracion?: number;
  comentarios?: string;
  flag_notificar_anulacion?: number;
} 