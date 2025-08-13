'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/providers/AuthProvider'
import { 
  CubeIcon, 
  EyeIcon, 
  CalendarIcon, 
  ExclamationTriangleIcon,
  CheckIcon
} from '@heroicons/react/24/outline'
import PatientModelViewer from '@/components/PatientModelViewer'

interface PatientModel {
  id: number
  name: string
  type: string
  date: string
  description: string
  fileUrl: string
  status: 'completed' | 'in_progress' | 'pending'
  category: 'superior' | 'inferior' | 'comparative'
}

interface ModelGroup {
  date: string
  models: PatientModel[]
}

export default function Modelos3DPage() {
  const { user } = useAuth()
  const [models, setModels] = useState<PatientModel[]>([])
  const [modelGroups, setModelGroups] = useState<ModelGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedModels, setSelectedModels] = useState<PatientModel[]>([])
  const [showViewer, setShowViewer] = useState(false)

  useEffect(() => {
    loadModels()
  }, [])

  useEffect(() => {
    // Agrupar modelos por fecha
    const groups = groupModelsByDate(models)
    setModelGroups(groups)
  }, [models])

  const loadModels = async () => {
    if (!user?.isVerified) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)
      
      // Modelos de ejemplo usando archivos existentes
      const mockModels: PatientModel[] = [
        {
          id: 1,
          name: 'Modelo Superior',
          type: 'Escaneo 3D',
          date: '2024-01-15',
          description: 'Escaneo 3D del arco dental superior para planificación del tratamiento',
          fileUrl: '/assets/3d/superior.ply',
          status: 'completed',
          category: 'superior'
        },
        {
          id: 2,
          name: 'Modelo Inferior',
          type: 'Escaneo 3D',
          date: '2024-01-15',
          description: 'Escaneo 3D del arco dental inferior para planificación del tratamiento',
          fileUrl: '/assets/3d/inferior.ply',
          status: 'completed',
          category: 'inferior'
        },
        {
          id: 3,
          name: 'Modelo Superior - Progreso',
          type: 'Escaneo 3D',
          date: '2024-02-20',
          description: 'Escaneo 3D del arco dental superior para seguimiento del tratamiento',
          fileUrl: '/assets/3d/superior.ply',
          status: 'completed',
          category: 'superior'
        },
        {
          id: 4,
          name: 'Modelo Inferior - Progreso',
          type: 'Escaneo 3D',
          date: '2024-02-20',
          description: 'Escaneo 3D del arco dental inferior para seguimiento del tratamiento',
          fileUrl: '/assets/3d/inferior.ply',
          status: 'completed',
          category: 'inferior'
        },
        {
          id: 5,
          name: 'Modelo Comparativo',
          type: 'Escaneo 3D',
          date: '2024-03-10',
          description: 'Modelo para comparar el progreso del tratamiento ortodóntico',
          fileUrl: '/assets/3d/superior.ply',
          status: 'in_progress',
          category: 'comparative'
        }
      ]

      setModels(mockModels)
    } catch (err) {
      console.error('Error cargando modelos:', err)
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }

  const groupModelsByDate = (models: PatientModel[]): ModelGroup[] => {
    const groups: { [key: string]: PatientModel[] } = {}
    
    models.forEach(model => {
      if (!groups[model.date]) {
        groups[model.date] = []
      }
      groups[model.date].push(model)
    })

    return Object.keys(groups)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime()) // Más reciente primero
      .map(date => ({
        date,
        models: groups[date].sort((a, b) => {
          // Ordenar por categoría: superior, inferior, comparative
          const categoryOrder = { superior: 1, inferior: 2, comparative: 3 }
          return categoryOrder[a.category] - categoryOrder[b.category]
        })
      }))
  }

  const handleModelToggle = (model: PatientModel) => {
    setSelectedModels(prev => {
      const isSelected = prev.some(m => m.id === model.id)
      if (isSelected) {
        return prev.filter(m => m.id !== model.id)
      } else {
        return [...prev, model]
      }
    })
  }

  const handleSelectGroup = (group: ModelGroup) => {
    setSelectedModels(group.models)
  }

  const handleClearSelection = () => {
    setSelectedModels([])
  }

  const handleViewSelected = () => {
    if (selectedModels.length > 0) {
      setShowViewer(true)
    }
  }

  const handleCloseViewer = () => {
    setShowViewer(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800'
      case 'pending':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado'
      case 'in_progress':
        return 'En Progreso'
      case 'pending':
        return 'Pendiente'
      default:
        return 'Desconocido'
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'superior':
        return 'bg-blue-100 text-blue-800'
      case 'inferior':
        return 'bg-purple-100 text-purple-800'
      case 'comparative':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryText = (category: string) => {
    switch (category) {
      case 'superior':
        return 'Superior'
      case 'inferior':
        return 'Inferior'
      case 'comparative':
        return 'Comparativo'
      default:
        return 'Otro'
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  if (!user?.isVerified) {
    return (
      <div className="space-y-6">
        {/* Título de la página */}
        <div className="border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-bold text-gray-900">Modelos 3D</h1>
          <p className="text-gray-600 mt-1">
            Visualiza tus modelos 3D dentales y el progreso de tu tratamiento
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-yellow-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">Verificación requerida</h3>
            <p className="mt-2 text-gray-500">
              Necesitas verificar tu cuenta con Dentalink para ver tus modelos 3D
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
        <h1 className="text-2xl font-bold text-gray-900">Modelos 3D</h1>
        <p className="text-gray-600 mt-1">
          Visualiza tus modelos 3D dentales y el progreso de tu tratamiento
        </p>
      </div>

      {/* Contenido principal */}
      {loading ? (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-500">Cargando modelos 3D...</p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">Error al cargar modelos</h3>
            <p className="mt-2 text-gray-500">{error}</p>
            <button
              onClick={loadModels}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Reintentar
            </button>
          </div>
        </div>
      ) : models.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="text-center py-12">
            <CubeIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">No hay modelos 3D</h3>
            <p className="mt-2 text-gray-500">
              Aún no tienes modelos 3D disponibles. Se generarán automáticamente durante tu tratamiento.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lista de modelos */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Mis Modelos 3D</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedModels.length} de {models.length} modelo{models.length !== 1 ? 's' : ''} seleccionado{selectedModels.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={handleClearSelection}
                    className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Limpiar
                  </button>
                  <button
                    onClick={handleViewSelected}
                    disabled={selectedModels.length === 0}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      selectedModels.length > 0
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Ver Seleccionados
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-6">
                {modelGroups.map((group) => (
                  <div key={group.date} className="space-y-3">
                    {/* Fecha del grupo */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-700">
                          {formatDate(group.date)}
                        </span>
                      </div>
                      <button
                        onClick={() => handleSelectGroup(group)}
                        className="text-xs text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        Seleccionar grupo
                      </button>
                    </div>

                    {/* Modelos del grupo */}
                    <div className="space-y-2">
                      {group.models.map((model) => {
                        const isSelected = selectedModels.some(m => m.id === model.id)
                        return (
                          <div
                            key={model.id}
                            className={`border rounded-lg p-3 transition-all cursor-pointer ${
                              isSelected 
                                ? 'border-blue-500 bg-blue-50 shadow-md' 
                                : 'border-gray-200 hover:shadow-md'
                            }`}
                            onClick={() => handleModelToggle(model)}
                          >
                            <div className="flex items-start space-x-3">
                              {/* Checkbox */}
                              <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center ${
                                isSelected 
                                  ? 'bg-blue-600 border-blue-600' 
                                  : 'border-gray-300'
                              }`}>
                                {isSelected && (
                                  <CheckIcon className="h-3 w-3 text-white" />
                                )}
                              </div>

                              {/* Información del modelo */}
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-2">
                                  <h3 className="text-sm font-semibold text-gray-900 truncate">
                                    {model.name}
                                  </h3>
                                  <div className="flex space-x-1">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(model.category)}`}>
                                      {getCategoryText(model.category)}
                                    </span>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(model.status)}`}>
                                      {getStatusText(model.status)}
                                    </span>
                                  </div>
                                </div>
                                
                                <p className="text-xs text-gray-600 mb-2">
                                  {model.description}
                                </p>
                                
                                <div className="flex items-center text-xs text-gray-500">
                                  <span className="capitalize">{model.type}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visor 3D */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Visor 3D</h2>
              <p className="text-sm text-gray-500 mt-1">
                {selectedModels.length > 0 
                  ? `${selectedModels.length} modelo${selectedModels.length !== 1 ? 's' : ''} seleccionado${selectedModels.length !== 1 ? 's' : ''}`
                  : 'Selecciona modelos para visualizarlos'
                }
              </p>
            </div>
            
            <div className="p-6">
              {showViewer && selectedModels.length > 0 ? (
                <div className="space-y-4">
                  {/* Información de modelos seleccionados */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">
                      Modelos seleccionados:
                    </h3>
                    <div className="space-y-1">
                      {selectedModels.map((model) => (
                        <div key={model.id} className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">{model.name}</span>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryColor(model.category)}`}>
                            {getCategoryText(model.category)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Visor múltiple */}
                  <div className="h-96 bg-gray-100 rounded-lg overflow-hidden">
                    <PatientModelViewer 
                      modelUrls={selectedModels.map(m => m.fileUrl)}
                      className="w-full h-full"
                    />
                  </div>
                  
                  <button
                    onClick={handleCloseViewer}
                    className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Cerrar Visor
                  </button>
                </div>
              ) : (
                <div className="h-96 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <CubeIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500">
                      {selectedModels.length > 0 
                        ? 'Haz clic en "Ver Seleccionados" para visualizar los modelos'
                        : 'Selecciona modelos de la lista para visualizarlos en 3D'
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 