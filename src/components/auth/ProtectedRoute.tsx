'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/AuthProvider'

interface ProtectedRouteProps {
  children: React.ReactNode
  requireVerification?: boolean
  redirectTo?: string
}

export default function ProtectedRoute({ 
  children, 
  requireVerification = true,
  redirectTo 
}: ProtectedRouteProps) {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading) {
      // Si no hay usuario, redirigir a login
      if (!user) {
        router.push('/auth/login')
        return
      }
      
      // Si requiere verificación y el usuario no está verificado, redirigir a verificación
      if (requireVerification && !user.isVerified) {
        router.push('/auth/verification-page')
        return
      }
    }
  }, [user, isLoading, requireVerification, router])

  // Si está cargando, mostrar loading
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  // Si no hay usuario o no está verificado (cuando se requiere), no mostrar nada
  if (!user || (requireVerification && !user.isVerified)) {
    return null
  }

  return <>{children}</>
} 