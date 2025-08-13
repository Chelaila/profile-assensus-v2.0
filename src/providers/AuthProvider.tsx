'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authApi } from '@/lib/api/auth'
import { User } from '@/lib/interfaces/user'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (token: string, userData: User) => void
  logout: () => void
  updateUser: (userData: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Computar isAuthenticated basado en la existencia del usuario
  const isAuthenticated = !!user

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    if (token) {
      // Validar token con el backend usando la API
      validateToken(token)
    } else {
      setIsLoading(false)
    }
  }, [])

  const validateToken = async (token: string) => {
    try {
      console.log('🔍 AuthProvider: Validando token...')
      const result = await authApi.validateToken(token)
      
      console.log('🔍 AuthProvider: Resultado completo:', result)
      
      if (result.valid && result.user) {
        console.log('✅ AuthProvider: Token válido, usuario:', result.user)
        setUser(result.user)
      } else if (result.success && result.data) {
        // Caso cuando el backend devuelve { success: true, data: { user } }
        console.log('✅ AuthProvider: Token válido (formato alternativo), usuario:', result.data)
        setUser(result.data)
      } else {
        console.log('❌ AuthProvider: Token inválido')
        // Token inválido, limpiar
        localStorage.removeItem('authToken')
      }
    } catch (error) {
      console.error('❌ AuthProvider: Error validating token:', error)
      localStorage.removeItem('authToken')
    } finally {
      setIsLoading(false)
    }
  }

  const login = (token: string, userData: User) => {
    localStorage.setItem('authToken', token)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    setUser(null)
  }

  const updateUser = (userData: User) => {
    console.log('🔄 AuthProvider: Actualizando usuario:', userData)
    setUser(userData)
    console.log('✅ AuthProvider: Usuario actualizado exitosamente')
  }

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated,
      login,
      logout,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 