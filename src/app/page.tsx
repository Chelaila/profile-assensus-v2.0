'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/AuthProvider'

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        // Si está autenticado, redirigir al dashboard
        router.push('/mi-perfil/dashboard')
      } else {
        // Si no está autenticado, redirigir al login
        router.push('/auth/login')
      }
    }
  }, [isAuthenticated, isLoading, router])

  // Mostrar un loading mientras se verifica la autenticación
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
    </div>
  )
}
