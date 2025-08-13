// Interfaces de actualización de cita

import type { DentalinkAppointment } from './appointments'

export interface UpdateAppointmentResponse {
  success: boolean;
  message: string;
  appointment?: DentalinkAppointment;
}

export interface AppointmentStatusesResponse {
  success: boolean;
  message: string;
  statuses: { [key: number]: string };
} 