'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/providers/AuthProvider'
import { authApi } from '@/lib/api/auth'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Link from 'next/link'
import { ShieldCheckIcon } from '@heroicons/react/24/outline'

export default function VerificationPage() {
  const router = useRouter()
  const { user, updateUser } = useAuth()
  const [formData, setFormData] = useState({
    rut: '',
    cellphone: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    // Si es el campo celular, remover espacios automáticamente
    if (name === 'cellphone') {
      const cleanValue = value.replace(/\s/g, '')
      setFormData(prev => ({
        ...prev,
        [name]: cleanValue
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
    
    // Limpiar errores cuando el usuario empiece a escribir
    if (error) setError('')
    if (success) setSuccess('')
  }

  // Función para validar RUT chileno
  const validateRut = (rut: string): boolean => {
    // Limpiar el RUT (remover puntos y espacios)
    const cleanRut = rut.replace(/\./g, '').replace(/\s/g, '');
    
    // Verificar formato básico (7-8 dígitos + guión + dígito verificador)
    if (!/^\d{7,8}[-][0-9kK]$/.test(cleanRut)) {
      return false;
    }

    // Obtener dígito verificador
    const dv = cleanRut.slice(-1).toUpperCase();
    const rutNumber = cleanRut.slice(0, -2); // Remover el guión también

    // Calcular dígito verificador
    let suma = 0;
    let multiplicador = 2;

    // Recorrer el RUT de derecha a izquierda
    for (let i = rutNumber.length - 1; i >= 0; i--) {
      suma += parseInt(rutNumber[i]) * multiplicador;
      multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }

    const dvCalculado = 11 - (suma % 11);
    const dvEsperado = dvCalculado === 11 ? '0' : dvCalculado === 10 ? 'K' : String(dvCalculado);

    return dv === dvEsperado;
  }

  // Función para validar formato de celular chileno
  const validateCellphone = (cellphone: string): boolean => {
    // Limpiar el celular de espacios y caracteres especiales
    const cleanCellphone = cellphone.replace(/\s/g, '').replace(/[^\d+]/g, '');
    
    // Aceptar diferentes formatos:
    // +56912345678 (11 dígitos después del +56)
    // +5691234567 (10 dígitos después del +56)
    // 56912345678 (11 dígitos después del 56)
    // 5691234567 (10 dígitos después del 56)
    // 912345678 (9 dígitos empezando con 9)
    
    if (cleanCellphone.startsWith('+56')) {
      const digitsAfter56 = cleanCellphone.slice(3);
      return digitsAfter56.length >= 9 && digitsAfter56.length <= 10;
    }
    
    if (cleanCellphone.startsWith('56')) {
      const digitsAfter56 = cleanCellphone.slice(2);
      return digitsAfter56.length >= 9 && digitsAfter56.length <= 10;
    }
    
    if (cleanCellphone.startsWith('9')) {
      return cleanCellphone.length === 9;
    }
    
    return false;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    // Validaciones
    if (!formData.rut || !formData.cellphone) {
      setError('Por favor, completa todos los campos')
      setIsLoading(false)
      return
    }

    if (!validateRut(formData.rut)) {
      setError('Por favor, ingresa un RUT válido (formato: XXXXXXXX-X sin puntos)')
      setIsLoading(false)
      return
    }

    if (!validateCellphone(formData.cellphone)) {
      setError('Por favor, ingresa un celular válido con código de país: +56912345678')
      setIsLoading(false)
      return
    }

    try {
      const token = localStorage.getItem('authToken')
      if (!token) {
        throw new Error('No hay token de autenticación')
      }

      console.log('🔍 Iniciando verificación con Dentalink...')
      console.log('📋 Datos a verificar:', { rut: formData.rut, cellphone: formData.cellphone })

      // Usar la API de lib/api/auth.ts
      const data = await authApi.verifyAndUpdateDentalink(token, {
        rut: formData.rut,
        cellphone: formData.cellphone
      })

      console.log('✅ Respuesta de verificación:', data)

      // El backend devuelve: { success, message, user }
      if (data) {
        // Si la verificación es exitosa, actualizar el usuario en el contexto
        if (data.user) {
          console.log('🔄 Actualizando usuario en contexto:', data.user)
          updateUser(data.user)
          
          // Verificar que la actualización fue exitosa
          console.log('✅ Usuario actualizado en contexto')
        } else {
          console.warn('⚠️ No se recibieron datos de usuario en la respuesta')
        }

        // Mostrar mensaje de éxito
        setSuccess(data.message || '¡Paciente verificado exitosamente!')
        
        console.log('🔄 Redirigiendo a mi-perfil en 2 segundos...')
        
        // Redirigir al usuario a mi-perfil después de 2 segundos
        setTimeout(() => {
          router.push('/mi-perfil')
        }, 2000)
      } else {
        setError(data || 'Error en la verificación')
      }
    } catch (err) {
      console.error('❌ Error en verificación:', err)
      setError(err instanceof Error ? err.message : 'Error en la verificación. Por favor, intenta de nuevo.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute requireVerification={false}>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Verificación de Paciente
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Confirma tu identidad para acceder a tu área privada
          </p>
        </div>

        {/* Información del usuario */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <h3 className="text-sm font-medium text-blue-900 mb-2">
            Usuario autenticado:
          </h3>
          <p className="text-sm text-blue-700">
            {user?.profiles?.[0]?.firstName} {user?.profiles?.[0]?.firstLastName} ({user?.email})
          </p>
          <div className="mt-2 flex items-center text-xs text-blue-600">
            <ShieldCheckIcon className="w-4 h-4 mr-1" />
            {user?.profiles?.[0]?.dentalinkId ? 'Verificado' : 'Pendiente de verificación'}
          </div>
        </div>

        {/* Instrucciones */}
        <div className="p-4 bg-yellow-50 rounded-lg">
          <h3 className="text-sm font-medium text-yellow-900 mb-2">
            ¿Por qué necesito verificar mi identidad?
          </h3>
          <p className="text-sm text-yellow-700">
            La verificación nos permite sincronizar tus datos con nuestro sistema de gestión dental y brindarte un servicio personalizado.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
              {success}
            </div>
          )}

          <div>
            <label htmlFor="rut" className="block text-sm font-medium text-gray-700 mb-2">
              RUT *
            </label>
            <input
              id="rut"
              name="rut"
              type="text"
              required
              value={formData.rut}
              onChange={handleInputChange}
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="12345678-9 (sin puntos)"
            />
            <p className="mt-1 text-xs text-gray-500">
              Ingresa tu RUT sin puntos, solo con guión: 12345678-9
            </p>
          </div>

          <div>
            <label htmlFor="cellphone" className="block text-sm font-medium text-gray-700 mb-2">
              Celular *
            </label>
            <input
              id="cellphone"
              name="cellphone"
              type="tel"
              required
              value={formData.cellphone}
              onChange={handleInputChange}
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="+56912345678"
            />
            <p className="mt-1 text-xs text-gray-500">
              Incluye código de país: +56912345678
            </p>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Verificando...
                </div>
              ) : (
                'Verificar Identidad'
              )}
            </button>
          </div>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿Tienes problemas con la verificación?{' '}
            <Link href="/contacto" className="font-medium text-blue-600 hover:text-blue-500">
              Contacta con soporte
            </Link>
          </p>
        </div>
      </div>
    </ProtectedRoute>
  )
} 