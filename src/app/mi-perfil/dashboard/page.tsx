'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/providers/AuthProvider'
import { authApi } from '@/lib/api/auth'
import { appointmentsApi, DentalinkAppointment } from '@/lib/api/appointments'
import ModuleCard from '@/components/dashboard/ModuleCard'
import QuickActions from '@/components/dashboard/QuickActions'
import { 
  CalendarIcon, 
  UserIcon, 
  GiftIcon, 
  DocumentTextIcon,
  ShieldCheckIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  MapPinIcon
} from '@heroicons/react/24/outline'

interface DashboardStats {
  nextAppointment?: DentalinkAppointment
  totalAppointments: number
  activeBenefits: number
  pendingDocuments: number
  isVerified: boolean
  lastSync?: string
}

export default function DashboardPage() {
  const { user, updateUser } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalAppointments: 0,
    activeBenefits: 2,
    pendingDocuments: 0,
    isVerified: !!user?.profiles?.[0]?.dentalinkId
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user?.profiles?.[0]?.dentalinkId) {
      syncData()
    } else {
      setIsLoading(false)
    }
  }, [user?.profiles])

  const syncData = async () => {
    try {
      const token = localStorage.getItem('authToken')
      if (!token) return

      const response = await authApi.syncDentalink(token)
      
      if (response.user) {
        updateUser(response.user)
      }

      // Cargar citas próximas
      try {
        const appointmentsResponse = await appointmentsApi.getUpcomingAppointments(token)
        if (appointmentsResponse.success && appointmentsResponse.appointments.length > 0) {
          const nextAppointment = appointmentsResponse.appointments[0] // La primera es la más próxima
          setStats(prev => ({
            ...prev,
            nextAppointment,
            totalAppointments: appointmentsResponse.appointments.length,
            lastSync: response.lastSync
          }))
        } else {
          setStats(prev => ({
            ...prev,
            totalAppointments: 0,
            lastSync: response.lastSync
          }))
        }
      } catch (error) {
        console.error('Error cargando citas:', error)
        setStats(prev => ({
          ...prev,
          lastSync: response.lastSync
        }))
      }
    } catch (error) {
      console.error('Error sincronizando datos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (fecha: string) => {
    if (!fecha) return 'Fecha no disponible'
    const date = new Date(fecha)
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (hora: string) => {
    if (!hora) return 'Hora no disponible'
    return hora.substring(0, 5) // Formato HH:MM
  }

  const quickActions = [
    {
      name: 'Agendar Cita',
      description: 'Reserva tu próxima consulta',
      icon: <CalendarIcon className="h-5 w-5" />,
      href: '/mi-perfil/citas',
      color: 'blue' as const
    },
    {
      name: 'Ver Beneficios',
      description: 'Revisa tus descuentos activos',
      icon: <GiftIcon className="h-5 w-5" />,
      href: '/mi-perfil/beneficios',
      color: 'green' as const
    },
    {
      name: 'Documentos',
      description: 'Accede a tus archivos médicos',
      icon: <DocumentTextIcon className="h-5 w-5" />,
      href: '/mi-perfil/documentos',
      color: 'purple' as const
    },
    {
      name: 'Mis Datos',
      description: 'Actualiza tu información',
      icon: <UserIcon className="h-5 w-5" />,
      href: '/mi-perfil/datos-personales',
      color: 'orange' as const
    }
  ]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Bienvenido de vuelta, {user?.firstName}</p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ModuleCard
          title="Próxima Cita"
          icon={<CalendarIcon className="h-6 w-6 text-blue-600" />}
          href="/mi-perfil/citas"
        >
          {stats.nextAppointment ? (
            <div className="mt-2">
              <p className="text-sm font-medium text-gray-900">
                {formatDate(stats.nextAppointment.fecha)}
              </p>
              <p className="text-sm text-gray-500">
                {formatTime(stats.nextAppointment.horaInicio)} - {stats.nextAppointment.nombreTratamiento}
              </p>
              <div className="flex items-center mt-1 text-xs text-gray-400">
                <MapPinIcon className="h-3 w-3 mr-1" />
                {stats.nextAppointment.nombreSucursal}
              </div>
            </div>
          ) : (
            <p className="text-sm text-gray-500 mt-2">No tienes citas programadas</p>
          )}
        </ModuleCard>

        <ModuleCard
          title="Estado de Verificación"
          icon={stats.isVerified ? 
            <CheckCircleIcon className="h-6 w-6 text-green-600" /> : 
            <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600" />
          }
          href={!stats.isVerified ? "/auth/verification-page" : undefined}
          badge={stats.isVerified ? "Verificado" : "Pendiente"}
        >
          <p className="text-sm text-gray-500 mt-2">
            {stats.isVerified ? 
              "Tu cuenta está verificada" : 
              "Completa tu verificación"
            }
          </p>
        </ModuleCard>

        <ModuleCard
          title="Citas Programadas"
          icon={<CalendarIcon className="h-6 w-6 text-blue-600" />}
          href="/mi-perfil/citas"
        >
          <p className="text-2xl font-bold text-gray-900 mt-2">{stats.totalAppointments}</p>
          <p className="text-sm text-gray-500">citas próximas</p>
        </ModuleCard>

        <ModuleCard
          title="Beneficios Activos"
          icon={<GiftIcon className="h-6 w-6 text-green-600" />}
          href="/mi-perfil/beneficios"
        >
          <p className="text-2xl font-bold text-gray-900 mt-2">{stats.activeBenefits}</p>
          <p className="text-sm text-gray-500">descuentos disponibles</p>
        </ModuleCard>
      </div>

      {/* Quick Actions */}
      <QuickActions actions={quickActions} />

      {/* Recent Activity */}
      <ModuleCard
        title="Actividad Reciente"
        icon={<ClockIcon className="h-6 w-6 text-gray-600" />}
      >
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-green-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Cuenta verificada exitosamente</p>
              <p className="text-xs text-gray-500">Hace 2 días</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Cita agendada: Limpieza Dental</p>
              <p className="text-xs text-gray-500">Hace 1 semana</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 bg-purple-400 rounded-full"></div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">Documento subido: Radiografía</p>
              <p className="text-xs text-gray-500">Hace 2 semanas</p>
            </div>
          </div>
        </div>
      </ModuleCard>

      {/* Sync Status */}
      {stats.lastSync && (
        <div className="text-xs text-gray-500 text-center">
          Última sincronización: {new Date(stats.lastSync).toLocaleString('es-ES')}
        </div>
      )}
    </div>
  )
} 