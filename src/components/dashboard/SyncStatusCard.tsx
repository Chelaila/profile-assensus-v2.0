'use client'

import { 
  ArrowPathIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  ClockIcon,
  CloudArrowDownIcon
} from '@heroicons/react/24/outline'
import { User } from '@/lib/api/auth'

interface SyncStatusCardProps {
  user: User
  onSync: () => void
  isLoading: boolean
  syncMessage: string
  syncStatus: 'idle' | 'success' | 'error'
}

export default function SyncStatusCard({ 
  user, 
  onSync, 
  isLoading, 
  syncMessage, 
  syncStatus 
}: SyncStatusCardProps) {
  const hasDentalinkProfile = user.dentalinkId && user.isVerified

  const getStatusIcon = () => {
    if (isLoading) return <ArrowPathIcon className="h-5 w-5 animate-spin" />
    if (syncStatus === 'success') return <CheckCircleIcon className="h-5 w-5 text-green-600" />
    if (syncStatus === 'error') return <ExclamationTriangleIcon className="h-5 w-5 text-red-600" />
    return <CloudArrowDownIcon className="h-5 w-5 text-blue-600" />
  }

  const getStatusText = () => {
    if (isLoading) return 'Sincronizando...'
    if (syncStatus === 'success') return 'Sincronizado'
    if (syncStatus === 'error') return 'Error de sincronización'
    return 'Sincronizar con Dentalink'
  }

  const getStatusColor = () => {
    if (isLoading) return 'text-blue-600'
    if (syncStatus === 'success') return 'text-green-600'
    if (syncStatus === 'error') return 'text-red-600'
    return 'text-blue-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Estado de Dentalink
        </h3>
        <div className={`flex items-center space-x-2 ${getStatusColor()}`}>
          {getStatusIcon()}
          <span className="text-sm font-medium">{getStatusText()}</span>
        </div>
      </div>

      {/* Estado de verificación */}
      <div className="mb-4">
        {hasDentalinkProfile ? (
          <div className="flex items-center text-green-600 bg-green-50 px-3 py-2 rounded-md">
            <CheckCircleIcon className="h-5 w-5 mr-2" />
            <span className="text-sm font-medium">Perfil verificado</span>
          </div>
        ) : (
          <div className="flex items-center text-amber-600 bg-amber-50 px-3 py-2 rounded-md">
            <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
            <span className="text-sm font-medium">Pendiente de verificación</span>
          </div>
        )}
      </div>

      {/* Información de sincronización */}
      {hasDentalinkProfile && (
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">ID Dentalink:</span>
            <span className="font-medium text-gray-900">{user.dentalinkId}</span>
          </div>
        </div>
      )}

      {/* Mensaje de sincronización */}
      {syncMessage && (
        <div className={`mb-4 p-3 rounded-md text-sm ${
          syncStatus === 'success' 
            ? 'bg-green-50 text-green-800' 
            : syncStatus === 'error'
            ? 'bg-red-50 text-red-800'
            : 'bg-blue-50 text-blue-800'
        }`}>
          {syncMessage}
        </div>
      )}

      {/* Botón de sincronización */}
      {hasDentalinkProfile && (
        <button
          onClick={onSync}
          disabled={isLoading}
          className={`w-full flex items-center justify-center px-4 py-2 rounded-md font-medium transition-colors ${
            isLoading
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
          }`}
        >
          <ArrowPathIcon className="h-4 w-4 mr-2" />
          {isLoading ? 'Sincronizando...' : 'Sincronizar datos'}
        </button>
      )}

      {/* Información adicional */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          La sincronización actualiza tus datos personales desde el sistema Dentalink
        </p>
      </div>
    </div>
  )
} 