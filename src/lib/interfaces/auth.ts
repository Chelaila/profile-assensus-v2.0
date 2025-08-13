// Interfaces relacionadas con autenticación y usuarios

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
  cellphone?: string;
  birthDate?: string;
} 