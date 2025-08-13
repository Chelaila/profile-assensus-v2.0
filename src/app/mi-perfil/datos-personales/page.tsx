'use client'

import { useState } from 'react'
import { useAuth } from '@/providers/AuthProvider'
import { authApi } from '@/lib/api/auth'
import UserProfileCard from '@/components/dashboard/UserProfileCard'
import PersonalInfoForm from '@/components/dashboard/PersonalInfoForm'

// Importación alternativa para SyncStatusCard
const SyncStatusCard = require('@/components/dashboard/SyncStatusCard').default

export default function DatosPersonalesPage() {
  const { user, updateUser } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [syncMessage, setSyncMessage] = useState('')
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle')

  // Console logs para debugging
  console.log('🔍 DatosPersonalesPage - Componente renderizado')
  console.log('🔍 DatosPersonalesPage - user:', user)
  console.log('🔍 DatosPersonalesPage - user?.profiles:', user?.profiles)
  console.log('🔍 DatosPersonalesPage - user?.profiles?.[0]:', user?.profiles?.[0])
  console.log('🔍 DatosPersonalesPage - user?.profiles?.[0]?.dentalinkId:', user?.profiles?.[0]?.dentalinkId)

  const handleSyncDentalink = async () => {
    console.log('🔄 DatosPersonalesPage - handleSyncDentalink iniciado')
    if (!user) {
      console.log('❌ DatosPersonalesPage - No hay usuario para sincronizar')
      return
    }
    
    setIsLoading(true)
    setSyncStatus('idle')
    setSyncMessage('')

    try {
      const token = localStorage.getItem('authToken')
      console.log('🔍 DatosPersonalesPage - Token encontrado:', !!token)
      if (!token) throw new Error('No hay token de autenticación')

      console.log('🔄 DatosPersonalesPage - Iniciando sincronización con Dentalink...')
      const data = await authApi.syncDentalink(token)

      console.log('✅ DatosPersonalesPage - Sincronización exitosa:', data)
      setSyncStatus('success')
      setSyncMessage(data.message || 'Datos sincronizados exitosamente')
      
      if (data.user) {
        console.log('🔄 DatosPersonalesPage - Actualizando usuario con datos sincronizados:', data.user)
        updateUser(data.user)
      }
    } catch (error) {
      console.error('❌ DatosPersonalesPage - Error sincronizando Dentalink:', error)
      setSyncStatus('error')
      setSyncMessage(error instanceof Error ? error.message : 'Error de conexión al sincronizar datos')
    } finally {
      setIsLoading(false)
      console.log('🏁 DatosPersonalesPage - Sincronización finalizada')
    }
  }

  if (!user) {
    console.log('❌ DatosPersonalesPage - No hay usuario, mostrando loading')
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  console.log('✅ DatosPersonalesPage - Usuario encontrado, renderizando contenido')

  return (
    <div className="space-y-6">
      {/* Título de la página */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Datos Personales</h1>
        <p className="text-gray-600 mt-1">
          Gestiona tu información personal y sincroniza con Dentalink
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tarjeta de perfil de usuario */}
          <UserProfileCard user={user} />

          {/* Formulario de información personal */}
          <PersonalInfoForm user={user} onUpdate={updateUser} />
        </div>

        {/* Columna lateral */}
        <div className="space-y-6">
          {/* Estado de sincronización con Dentalink */}
          <SyncStatusCard 
            user={user}
            onSync={handleSyncDentalink}
            isLoading={isLoading}
            syncMessage={syncMessage}
            syncStatus={syncStatus}
          />
        </div>
      </div>
    </div>
  )
} 