// Interfaces de respuestas de autenticación
import type { User } from './user'

export interface LoginResponse {
  token: string;
  user: User;
}

export interface ValidateTokenResponse {
  valid?: boolean;
  user?: User;
  message?: string;
  // Formato alternativo del backend NestJS
  success?: boolean;
  data?: User;
}       