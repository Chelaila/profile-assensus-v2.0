'use client'

import { useState, useEffect } from 'react'
import { CalendarIcon, ClockIcon, MapPinIcon, UserIcon, ExclamationTriangleIcon, CheckIcon, XMarkIcon, PencilIcon } from '@heroicons/react/24/outline'
import { appointmentsApi, DentalinkAppointment } from '@/lib/api/appointments'

interface AppointmentsSectionProps {
  user: any
}

export default function AppointmentsSection({ user }: AppointmentsSectionProps) {
  const [appointments, setAppointments] = useState<DentalinkAppointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'upcoming' | 'all'>('upcoming')
  const [updatingAppointment, setUpdatingAppointment] = useState<number | null>(null)
  const [showCancelModal, setShowCancelModal] = useState<number | null>(null)
  const [cancelComment, setCancelComment] = useState('')
  const [notificarAnulacion, setNotificarAnulacion] = useState(true)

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
      
      // Log detallado de la primera cita para ver la estructura
      if (response.appointments && response.appointments.length > 0) {
        console.log('🔍 Primera cita (estructura completa):', response.appointments[0])
        console.log('🔍 Campos de tiempo de la primera cita:', {
          horaInicio: response.appointments[0].horaInicio,
          horaFin: response.appointments[0].horaFin,
          fecha: response.appointments[0].fecha
        })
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

  const handleSetPending = async (appointmentId: number) => {
    alert('Funcionalidad de marcar como pendiente en desarrollo. Próximamente disponible.');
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
    // Solo permitir modificar citas que no estén anuladas
    if (appointment.estadoAnulacion === 1) {
      return false;
    }

    // En "Todas las Citas" solo permitir modificar citas futuras
    if (activeTab === 'all') {
      const today = new Date().toISOString().split('T')[0];
      return appointment.fecha >= today;
    }

    // En "Próximas Citas" permitir modificar todas las citas mostradas (ya están filtradas)
    return true;
  }

  if (!user?.isVerified) {
    return (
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
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Mis Citas</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
          Solicitar Cita
        </button>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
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
          Historial de Citas
        </button>
      </div>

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
      ) : appointments.length === 0 ? (
        <div className="text-center py-12">
          <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            {activeTab === 'upcoming' ? 'No tienes próximas citas' : 'No tienes citas en tu historial'}
          </h3>
          <p className="mt-2 text-gray-500">
            {activeTab === 'upcoming' 
              ? 'Agenda tu próxima consulta odontológica' 
              : 'Aquí aparecerán todas tus citas pasadas y futuras'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => {
            const isPast = new Date(appointment.fecha) < new Date();
            const isToday = appointment.fecha === new Date().toISOString().split('T')[0];
            
            return (
              <div key={appointment.id} className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                isPast ? 'bg-gray-50' : 'bg-white'
              }`}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-gray-900">
                        {appointment.nombreTratamiento || 'Tratamiento no especificado'}
                      </h4>
                      {activeTab === 'all' && (
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          isPast ? 'bg-gray-100 text-gray-600' : 
                          isToday ? 'bg-blue-100 text-blue-800' : 
                          'bg-green-100 text-green-800'
                        }`}>
                          {isPast ? 'Pasada' : isToday ? 'Hoy' : 'Futura'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <UserIcon className="h-4 w-4 mr-1" />
                      {appointment.nombreDentista || 'Dentista no especificado'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <MapPinIcon className="h-4 w-4 mr-1" />
                      {appointment.nombreSucursal || 'Sucursal no especificada'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      {formatDate(appointment.fecha)} a las {formatTime(appointment.horaInicio)}
                    </div>
                  </div>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.estadoCita, appointment.estadoAnulacion)}`}>
                    {getStatusText(appointment.estadoCita, appointment.estadoAnulacion)}
                  </span>
                </div>
                
                {appointment.motivoAtencion && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Motivo:</span> {appointment.motivoAtencion}
                    </p>
                  </div>
                )}
                
                {appointment.comentarios && (
                  <div className="mt-2">
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Comentarios:</span> {appointment.comentarios}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex space-x-2">
                  {canModifyAppointment(appointment) && (
                    <>
                      {appointment.estadoCita && appointment.estadoCita.toLowerCase() === 'no confirmado' && (
                        <button 
                          onClick={() => handleConfirmAppointment(appointment.dentalinkId)}
                          disabled={updatingAppointment === appointment.dentalinkId}
                          className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center disabled:opacity-50"
                        >
                          {updatingAppointment === appointment.dentalinkId ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600 mr-1"></div>
                          ) : (
                            <CheckIcon className="h-4 w-4 mr-1" />
                          )}
                          Confirmar
                        </button>
                      )}
                      
                      {appointment.estadoCita && appointment.estadoCita.toLowerCase() === 'confirmado' && (
                        <button 
                          onClick={() => handleSetPending(appointment.dentalinkId)}
                          disabled={updatingAppointment === appointment.dentalinkId}
                          className="text-yellow-600 hover:text-yellow-800 text-sm font-medium flex items-center disabled:opacity-50"
                        >
                          {updatingAppointment === appointment.dentalinkId ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-1"></div>
                          ) : (
                            <PencilIcon className="h-4 w-4 mr-1" />
                          )}
                          Marcar Pendiente
                        </button>
                      )}
                      
                      <button 
                        onClick={() => setShowCancelModal(appointment.dentalinkId)}
                        disabled={updatingAppointment === appointment.dentalinkId}
                        className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center disabled:opacity-50"
                      >
                        {updatingAppointment === appointment.dentalinkId ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600 mr-1"></div>
                        ) : (
                          <XMarkIcon className="h-4 w-4 mr-1" />
                        )}
                        Cancelar
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de Cancelación */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Cancelar Cita</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comentario (opcional)
              </label>
              <textarea
                value={cancelComment}
                onChange={(e) => setCancelComment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Motivo de la cancelación..."
              />
            </div>
            
            <div className="mb-6">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={notificarAnulacion}
                  onChange={(e) => setNotificarAnulacion(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600"
                />
                <span className="ml-2 text-sm text-gray-700">
                  Notificar cancelación por email
                </span>
              </label>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowCancelModal(null)
                  setCancelComment('')
                  setNotificarAnulacion(true)
                }}
                className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleCancelAppointment(showCancelModal)}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                Confirmar Cancelación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 