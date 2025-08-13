'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/AuthProvider'

interface AuthRedirectProps {
  children: React.ReactNode
  redirectTo?: string
}

export default function AuthRedirect({ 
  children, 
  redirectTo = '/mi-perfil/dashboard' 
}: AuthRedirectProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, isLoading, router, redirectTo])

  // Solo mostrar loading si está cargando Y está autenticado (para evitar parpadeo)
  if (isLoading && isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Si está autenticado, no mostrar nada (se está redirigiendo)
  if (isAuthenticated) {
    return null
  }

  // Si no está autenticado, mostrar el contenido normalmente
  return <>{children}</>
} 