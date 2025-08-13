// Interfaces relacionadas con Dentalink

export interface DentalinkVerifyRequest {
  rut: string;
  cellphone: string;
}

export interface DentalinkVerifyResponse {
  exists: boolean;
  patient?: {
    id: number;
    rut: string;
    nombre: string;
    apellidos: string;
    celular?: string;
  };
  cellphoneMatch?: boolean;
  message: string;
  user?: any; // Puede ser User si se importa
} 