// Interfaces relacionadas con citas (appointments)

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