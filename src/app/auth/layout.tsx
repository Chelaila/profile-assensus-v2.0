'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  const router = useRouter()

  useEffect(() => {
    // Solo redirigir si el usuario está completamente verificado
    const token = localStorage.getItem('authToken')
    if (token) {
      // Verificar si el usuario está verificado consultando el token
      // Por ahora, permitimos acceso a las páginas de auth
      // La lógica de redirección se maneja en cada página individual
    }
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Contenido de autenticación */}
        <div className="bg-white py-8 px-6 shadow-xl rounded-lg">
          {children}
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            © 2025 Assensus. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </div>
  )
} 