'use client'

import { useState } from 'react'
import { UserIcon, EnvelopeIcon, PhoneIcon, CalendarIcon } from '@heroicons/react/24/outline'
import { User } from '@/lib/api/auth'

interface PersonalInfoFormProps {
  user: User
  onUpdate: (user: User) => void
}

export default function PersonalInfoForm({ user, onUpdate }: PersonalInfoFormProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    secondName: user.secondName || '',
    firstLastName: user.firstLastName || '',
    secondLastName: user.secondLastName || '',
    cellphone: user.cellphone || '',
    birthDate: user.birthDate ? user.birthDate.split('T')[0] : ''
  })
  const [isLoading, setIsLoading] = useState(false)

  // Función para convertir fecha de yyyy-MM-dd a dd-MM-yyyy
  const formatDateForDisplay = (dateString: string): string => {
    if (!dateString) return ''
    
    console.log('🔄 Convirtiendo fecha para display:', dateString)
    
    // Si ya está en formato dd-MM-yyyy, devolverlo tal como está
    if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
      console.log('✅ Ya en formato dd-MM-yyyy:', dateString)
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
    console.log('📅 Convertido para display:', `${dateString} → ${formattedDate}`)
    
    return formattedDate
  }

  // Función para convertir fecha de dd-MM-yyyy a yyyy-MM-dd
  const formatDateForInput = (dateString: string): string => {
    if (!dateString) return ''
    
    console.log('🔄 Convirtiendo fecha para input:', dateString)
    
    // Si ya está en formato yyyy-MM-dd, devolverlo tal como está
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      console.log('✅ Ya en formato yyyy-MM-dd:', dateString)
      return dateString
    }
    
    // Si está en formato dd-MM-yyyy, convertirlo
    const parts = dateString.split('-')
    if (parts.length === 3) {
      const [day, month, year] = parts
      const convertedDate = `${year}-${month}-${day}`
      console.log('📅 Convertido:', `${dateString} → ${convertedDate}`)
      return convertedDate
    }
    
    console.log('⚠️ Formato no reconocido, devolviendo original:', dateString)
    return dateString
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    
    try {
      const token = localStorage.getItem('authToken')
      if (!token) throw new Error('No hay token de autenticación')

      const response = await fetch('/api/user/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        const updatedUser = await response.json()
        onUpdate(updatedUser.user)
        setIsEditing(false)
      } else {
        const error = await response.json()
        alert(error.message || 'Error al actualizar datos')
      }
    } catch (error) {
      console.error('Error actualizando perfil:', error)
      alert('Error de conexión al actualizar datos')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      firstName: user.firstName || '',
      secondName: user.secondName || '',
      firstLastName: user.firstLastName || '',
      secondLastName: user.secondLastName || '',
      cellphone: user.cellphone || '',
      birthDate: user.birthDate ? user.birthDate.split('T')[0] : ''
    })
    setIsEditing(false)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Información Personal
        </h3>
        
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
          >
            Editar
          </button>
        ) : (
          <div className="flex space-x-2">
            <button
              onClick={handleCancel}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {/* Email (solo lectura) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <EnvelopeIcon className="h-4 w-4 inline mr-1" />
            Correo electrónico
          </label>
          <input
            type="email"
            value={user.email}
            disabled
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            El correo electrónico no se puede modificar
          </p>
        </div>

        {/* Nombres */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <UserIcon className="h-4 w-4 inline mr-1" />
              Primer nombre *
            </label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              disabled={!isEditing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Segundo nombre
            </label>
            <input
              type="text"
              value={formData.secondName}
              onChange={(e) => handleInputChange('secondName', e.target.value)}
              disabled={!isEditing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
        </div>

        {/* Apellidos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Primer apellido *
            </label>
            <input
              type="text"
              value={formData.firstLastName}
              onChange={(e) => handleInputChange('firstLastName', e.target.value)}
              disabled={!isEditing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Segundo apellido
            </label>
            <input
              type="text"
              value={formData.secondLastName}
              onChange={(e) => handleInputChange('secondLastName', e.target.value)}
              disabled={!isEditing}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
        </div>

        {/* RUT (solo lectura si viene de Dentalink) */}
        {user.rut && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              RUT
            </label>
            <input
              type="text"
              value={user.rut}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
            />
            <p className="text-xs text-gray-500 mt-1">
              El RUT se sincroniza desde Dentalink
            </p>
          </div>
        )}

        {/* Celular */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <PhoneIcon className="h-4 w-4 inline mr-1" />
            Celular
          </label>
          <input
            type="tel"
            value={formData.cellphone}
            onChange={(e) => handleInputChange('cellphone', e.target.value)}
            disabled={!isEditing}
            placeholder="+56 9 1234 5678"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
          />
        </div>

        {/* Fecha de nacimiento */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <CalendarIcon className="h-4 w-4 inline mr-1" />
            Fecha de nacimiento
          </label>
          <input
            type="text"
            value={isEditing ? formatDateForDisplay(formData.birthDate) : formatDateForDisplay(user.birthDate || '')}
            onChange={(e) => {
              const value = e.target.value
              // Permitir solo números y guiones
              if (/^[\d-]*$/.test(value)) {
                // Convertir formato dd-MM-yyyy a yyyy-MM-dd para el backend
                const convertedDate = formatDateForInput(value)
                setFormData(prev => ({
                  ...prev,
                  birthDate: convertedDate
                }))
              }
            }}
            disabled={!isEditing}
            placeholder="dd-MM-yyyy"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Formato: dd-MM-yyyy (ejemplo: 04-11-1994)
          </p>
        </div>
      </div>

      {isEditing && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            * Los campos marcados con asterisco son obligatorios
          </p>
        </div>
      )}
    </div>
  )
} 