'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/providers/AuthProvider'
import { appointmentsApi, DentalinkAppointment } from '@/lib/api/appointments'
import { 
  CalendarIcon, 
  ClockIcon, 
  MapPinIcon, 
  UserIcon, 
  ExclamationTriangleIcon, 
  CheckIcon, 
  XMarkIcon, 
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline'

export default function CitasPage() {
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<DentalinkAppointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'upcoming' | 'all'>('upcoming')
  const [updatingAppointment, setUpdatingAppointment] = useState<number | null>(null)
  const [showCancelModal, setShowCancelModal] = useState<number | null>(null)
  const [cancelComment, setCancelComment] = useState('')
  const [notificarAnulacion, setNotificarAnulacion] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  useEffect(() => {
    loadAppointments()
  }, [activeTab])

  const loadAppointments = async () => {
    if (!user?.isVerified) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      
      const token = localStorage.getItem('authToken')
      if (!token) {
        throw new Error('No hay token de autenticación')
      }

      let response
      if (activeTab === 'upcoming') {
        response = await appointmentsApi.getUpcomingAppointments(token)
      } else {
        response = await appointmentsApi.getMyAppointments(token)
      }

      console.log('🔍 Respuesta del backend:', response)
      console.log('🔍 Citas recibidas:', response.appointments)
      console.log('🔍 Número de citas:', response.appointments?.length || 0)
      
      if (response.appointments && response.appointments.length > 0) {
        console.log('🔍 Primera cita (estructura completa):', response.appointments[0])
      }

      if (response.success) {
        setAppointments(response.appointments || [])
      } else {
        setError(response.message)
      }
    } catch (err) {
      console.error('Error cargando citas:', err)
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmAppointment = async (appointmentId: number) => {
    alert('Funcionalidad de confirmar cita en desarrollo. Próximamente disponible.');
  }

  const handleCancelAppointment = async (appointmentId: number) => {
    alert('Funcionalidad de cancelar cita en desarrollo. Próximamente disponible.');
  }

  const getStatusColor = (estadoCita: string, estadoAnulacion: number) => {
    if (estadoAnulacion === 1) {
      return 'bg-red-100 text-red-800'
    }
    
    if (!estadoCita) {
      return 'bg-gray-100 text-gray-800'
    }
    
    switch (estadoCita.toLowerCase()) {
      case 'confirmado':
      case 'confirmada':
        return 'bg-green-100 text-green-800'
      case 'pendiente':
      case 'no confirmado':
        return 'bg-yellow-100 text-yellow-800'
      case 'anulado':
      case 'cancelado':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (estadoCita: string, estadoAnulacion: number) => {
    if (estadoAnulacion === 1) {
      return 'Cancelada'
    }
    return estadoCita || 'Sin estado'
  }

  const formatDateTime = (fecha: string, hora: string) => {
    if (!fecha || !hora) return 'Fecha y hora no disponibles'
    const date = new Date(`${fecha}T${hora}`)
    return date.toLocaleString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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

  const canModifyAppointment = (appointment: DentalinkAppointment) => {
    if (appointment.estadoAnulacion === 1) {
      return false;
    }

    if (activeTab === 'all') {
      const today = new Date().toISOString().split('T')[0];
      return appointment.fecha >= today;
    }

    return true;
  }

  // Filtrar citas
  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = searchTerm === '' || 
      appointment.nombreTratamiento.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.nombreDentista.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.nombreSucursal.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || 
      getStatusText(appointment.estadoCita, appointment.estadoAnulacion).toLowerCase() === statusFilter.toLowerCase()
    
    return matchesSearch && matchesStatus
  })

  if (!user?.isVerified) {
    return (
      <div className="space-y-6">
        {/* Título de la página */}
        <div className="border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Mis Citas</h1>
          <p className="text-gray-600 mt-1">
            Gestiona tus citas médicas y tratamientos
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Mis Citas</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
              Solicitar Cita
            </button>
          </div>
          
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-yellow-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">Verificación requerida</h3>
            <p className="mt-2 text-gray-500">
              Necesitas verificar tu cuenta con Dentalink para ver tus citas
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Título de la página */}
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Mis Citas</h1>
        <p className="text-gray-600 mt-1">
          Gestiona tus citas médicas y tratamientos
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Mis Citas</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Solicitar Cita
          </button>
        </div>

        {/* Filtros y búsqueda */}
        <div className="mb-6 space-y-4">
          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'upcoming'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Próximas Citas
            </button>
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                activeTab === 'all'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Todas las Citas
            </button>
          </div>

          {/* Búsqueda y filtros */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar citas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="relative">
              <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Todos los estados</option>
                <option value="confirmado">Confirmado</option>
                <option value="pendiente">Pendiente</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>

            <div className="text-sm text-gray-500 flex items-center">
              {filteredAppointments.length} citas encontradas
            </div>
          </div>
        </div>

        {/* Contenido de citas */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-500">Cargando citas...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">Error al cargar citas</h3>
            <p className="mt-2 text-gray-500">{error}</p>
            <button
              onClick={loadAppointments}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Reintentar
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="text-center py-12">
            <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No hay citas</h3>
            <p className="mt-2 text-gray-500">
              {activeTab === 'upcoming' 
                ? 'No tienes citas próximas programadas'
                : 'No se encontraron citas con los filtros aplicados'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {appointment.nombreTratamiento}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Dr. {appointment.nombreDentista}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.estadoCita, appointment.estadoAnulacion)}`}>
                    {getStatusText(appointment.estadoCita, appointment.estadoAnulacion)}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {formatDate(appointment.fecha)}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    {formatTime(appointment.horaInicio)} - {formatTime(appointment.horaFin)}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPinIcon className="h-4 w-4 mr-2" />
                    {appointment.nombreSucursal}
                  </div>
                </div>

                {appointment.motivoAtencion && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-700">
                      <strong>Motivo:</strong> {appointment.motivoAtencion}
                    </p>
                  </div>
                )}

                {canModifyAppointment(appointment) && (
                  <div className="flex space-x-2 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleConfirmAppointment(appointment.id)}
                      disabled={updatingAppointment === appointment.id}
                      className="flex items-center px-3 py-1 text-sm text-green-600 hover:bg-green-50 rounded-md transition-colors disabled:opacity-50"
                    >
                      <CheckIcon className="h-4 w-4 mr-1" />
                      Confirmar
                    </button>
                    <button
                      onClick={() => handleCancelAppointment(appointment.id)}
                      disabled={updatingAppointment === appointment.id}
                      className="flex items-center px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50"
                    >
                      <XMarkIcon className="h-4 w-4 mr-1" />
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
} 