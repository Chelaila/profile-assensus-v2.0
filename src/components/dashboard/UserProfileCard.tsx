'use client'

import { UserIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline'
import { User } from '@/lib/api/auth'

interface UserProfileCardProps {
  user: User
}

export default function UserProfileCard({ user }: UserProfileCardProps) {
  const hasDentalinkData = user.dentalinkId && user.isVerified
  const hasGoogleData = user.googleId

  // Función para formatear fecha en formato dd-MM-yyyy
  const formatDate = (dateString: string): string => {
    if (!dateString) return ''
    
    console.log('🔍 Formateando fecha:', dateString)
    
    // Si la fecha ya está en formato dd-MM-yyyy, devolverla tal como está
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
      console.log('✅ Fecha ya en formato correcto:', dateString)
      return dateString
    }
    
    const date = new Date(dateString)
    if (isNaN(date.getTime())) {
      console.log('❌ Fecha inválida:', dateString)
      return dateString
    }
    
    const day = date.getDate().toString().padStart(2, '0')
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear()
    
    const formattedDate = `${day}-${month}-${year}`
    console.log('📅 Fecha formateada:', `${dateString} → ${formattedDate}`)
    
    return formattedDate
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start space-x-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.fullName || 'Usuario'}
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
              <UserIcon className="h-8 w-8 text-blue-600" />
            </div>
          )}
        </div>

        {/* Información del usuario */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <h2 className="text-xl font-semibold text-gray-900">
              {user.fullName || 'Usuario'}
            </h2>
            
            {/* Indicadores de verificación */}
            <div className="flex items-center space-x-1">
              {hasDentalinkData && (
                <div className="flex items-center text-green-600" title="Verificado con Dentalink">
                  <CheckCircleIcon className="h-5 w-5" />
                  <span className="sr-only">Verificado con Dentalink</span>
                </div>
              )}
              
              {hasGoogleData && (
                <div className="flex items-center text-blue-600" title="Cuenta de Google">
                  <CheckCircleIcon className="h-5 w-5" />
                  <span className="sr-only">Cuenta de Google</span>
                </div>
              )}
            </div>
          </div>

          <p className="text-gray-600 mb-3">{user.email}</p>

          {/* Estado de verificación */}
          {!hasDentalinkData && (
            <div className="flex items-center text-amber-600 bg-amber-50 px-3 py-2 rounded-md">
              <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">
                Necesitas verificar tu identidad con Dentalink
              </span>
            </div>
          )}

          {/* Información adicional */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {user.rut && (
              <div>
                <span className="font-medium text-gray-700">RUT:</span>
                <span className="ml-2 text-gray-600">{user.rut}</span>
              </div>
            )}
            
            {user.cellphone && (
              <div>
                <span className="font-medium text-gray-700">Celular:</span>
                <span className="ml-2 text-gray-600">{user.cellphone}</span>
              </div>
            )}
            
            {user.birthDate && (
              <div>
                <span className="font-medium text-gray-700">Fecha de nacimiento:</span>
                <span className="ml-2 text-gray-600">
                  {formatDate(user.birthDate)}
                </span>
              </div>
            )}
            
            {user.status && (
              <div>
                <span className="font-medium text-gray-700">Estado:</span>
                <span className="ml-2 text-gray-600 capitalize">{user.status}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
} 