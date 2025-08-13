import { env } from '@/config/env'
import type {
  LoginRequest,
  RegisterRequest
} from '@/lib/interfaces/auth'
import type {
  User,
  GoogleAuthRequest
} from '@/lib/interfaces/user'
import type {
  LoginResponse,
  ValidateTokenResponse
} from '@/lib/interfaces/auth-responses'
import type {
  DentalinkVerifyRequest,
  DentalinkVerifyResponse
} from '@/lib/interfaces/dentalink'

const API_BASE_URL = env.NEXT_PUBLIC_API_URL

export const authApi = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error de autenticación');
    }

    const data = await response.json();
    // Adaptar la respuesta del backend NestJS
    return {
      token: data.data.access_token,
      user: data.data.user,
    };
  },

  async register(userData: RegisterRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error en el registro');
    }

    return response.json();
  },

  async googleAuth(googleData: GoogleAuthRequest): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/google`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(googleData),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error en autenticación con Google');
    }

    return response.json();
  },

  async validateToken(token: string): Promise<ValidateTokenResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/validate`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        
        // Si el backend devuelve directamente el user
        if (data.id && data.email) {
          return {
            valid: true,
            user: data
          };
        }
        
        // Si el backend devuelve { valid: true, user: {...} }
        if (data.valid && data.user) {
          return data;
        }
        
        // Caso por defecto
        return {
          valid: true,
          user: data
        };
      } else {
        return {
          valid: false,
          message: 'Token inválido o expirado'
        };
      }
    } catch (error) {
      return {
        valid: false,
        message: 'Error de conexión'
      };
    }
  },

  async verifyDentalink(token: string, data: DentalinkVerifyRequest): Promise<DentalinkVerifyResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/verify-dentalink`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error en verificación de Dentalink');
    }

    return response.json();
  },

  async verifyAndUpdateDentalink(token: string, data: DentalinkVerifyRequest): Promise<DentalinkVerifyResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/verify-and-update-dentalink`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Error en verificación y actualización de Dentalink');
    }

    return response.json();
  },

  async syncDentalink(token: string) {
    const response = await fetch(`${API_BASE_URL}/auth/sync-dentalink`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error sincronizando con Dentalink');
    }

    return response.json();
  },
};