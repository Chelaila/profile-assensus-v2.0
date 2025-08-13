import { env } from '@/config/env'

const API_BASE_URL = env.NEXT_PUBLIC_API_URL

export interface DentalinkAppointment {
  id: number;
  dentalinkId: number;
  idPaciente: number;
  nombrePaciente: string;
  nombreSocialPaciente?: string;
  idEstado: number;
  estadoCita: string;
  estadoAnulacion: number;
  estadoConfirmacion: number;
  idTratamiento: number;
  nombreTratamiento: string;
  tratamientoSinAsignar: number;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  duracion: number;
  idDentista: number;
  nombreDentista: string;
  idSucursal: number;
  nombreSucursal: string;
  motivoAtencion?: string;
  idSillon: number;
  nombreSillon: string;
  idLugarAtencion?: number;
  nombreLugarAtencion?: string;
  comentarios?: string;
  fechaActualizacion: string;
  validacionEstado?: string;
  fechaValidacion?: string;
  isConfirmed: boolean;
  isCancelled: boolean;
  isPending: boolean;
  isFuture: boolean;
  isToday: boolean;
  links: any[];
}

export interface AppointmentsResponse {
  success: boolean;
  message: string;
  appointments: DentalinkAppointment[];
}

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

export const appointmentsApi = {
  async getMyAppointments(token: string): Promise<AppointmentsResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/my-appointments`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo citas');
    }

    return response.json();
  },

  async getUpcomingAppointments(token: string): Promise<AppointmentsResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/upcoming`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo próximas citas');
    }

    return response.json();
  },

  async getAppointmentById(token: string, appointmentId: number): Promise<AppointmentResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo cita');
    }

    return response.json();
  },

  // Métodos adicionales para administración (opcional)
  async getAllAppointments(token: string): Promise<AppointmentsResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/admin/all`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo todas las citas');
    }

    return response.json();
  },

  async getAppointmentsByDate(token: string, date: string): Promise<AppointmentsResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/admin/by-date/${date}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo citas por fecha');
    }

    return response.json();
  },

  async getAppointmentsByStatus(token: string, status: string): Promise<AppointmentsResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/admin/by-status/${status}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo citas por estado');
    }

    return response.json();
  },

  // Métodos para actualizar citas
  async confirmAppointment(token: string, appointmentId: number, comentarios?: string): Promise<UpdateAppointmentResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/confirm`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ comentarios }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error confirmando cita');
    }

    return response.json();
  },

  async cancelAppointment(
    token: string, 
    appointmentId: number, 
    comentarios?: string, 
    notificarAnulacion: boolean = true
  ): Promise<UpdateAppointmentResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/cancel`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ comentarios, notificarAnulacion }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error cancelando cita');
    }

    return response.json();
  },

  async setAppointmentPending(token: string, appointmentId: number, comentarios?: string): Promise<UpdateAppointmentResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/pending`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ comentarios }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error marcando cita como pendiente');
    }

    return response.json();
  },

  async updateAppointment(
    token: string, 
    appointmentId: number, 
    updateData: UpdateAppointmentRequest
  ): Promise<UpdateAppointmentResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/${appointmentId}/update`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error actualizando cita');
    }

    return response.json();
  },

  async getAppointmentStatuses(token: string): Promise<AppointmentStatusesResponse> {
    const response = await fetch(`${API_BASE_URL}/appointments/statuses`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error obteniendo estados de citas');
    }

    return response.json();
  },
}; 