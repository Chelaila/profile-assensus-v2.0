'use client'

import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { ChevronRightIcon, BellIcon, CogIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { useAuth } from '@/providers/AuthProvider'
import Link from 'next/link'
import Image from 'next/image'

interface BreadcrumbItem {
  name: string
  href?: string
}

const getBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  const segments = pathname.split('/').filter(Boolean)
  const breadcrumbs: BreadcrumbItem[] = []

  if (segments[0] === 'mi-perfil') {
    if (segments[1]) {
      const sectionNames: { [key: string]: string } = {
        'dashboard': 'Dashboard',
        'datos-personales': 'Mis Datos',
        'citas': 'Mis Citas',
        'modelos-3d': 'Modelos 3D',
        'beneficios': 'Beneficios',
        'documentos': 'Documentos',
        'configuracion': 'Configuración'
      }
      
      const sectionName = sectionNames[segments[1]] || segments[1]
      breadcrumbs.push({ name: sectionName, href: `/mi-perfil/${segments[1]}` })
      
      if (segments[2]) {
        const subsectionNames: { [key: string]: string } = {
          'historial': 'Historial',
          'agendar': 'Agendar',
          'recetas': 'Recetas',
          'presupuestos': 'Presupuestos',
          'perfil': 'Perfil',
          'notificaciones': 'Notificaciones'
        }
        
        const subsectionName = subsectionNames[segments[2]] || segments[2]
        breadcrumbs.push({ name: subsectionName })
      }
    }
  }

  return breadcrumbs
}

export default function PatientHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const breadcrumbs = getBreadcrumbs(pathname)

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-4 lg:px-6">
      <div className="flex items-center justify-between">
        {/* Left side - Logo and Breadcrumbs */}
        <div className="flex items-center space-x-6">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/mi-perfil/dashboard" className="flex items-center space-x-2">
              <Image
                src="/assets/logo.png"
                alt="Assensus"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-lg font-semibold text-gray-900">Assensus</span>
            </Link>
          </div>

          {/* Breadcrumbs */}
          {breadcrumbs.length > 0 && (
            <nav className="hidden md:flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2">
                {breadcrumbs.map((item, index) => (
                  <li key={index} className="flex items-center">
                    {index > 0 && (
                      <ChevronRightIcon className="h-4 w-4 text-gray-400 mx-2" />
                    )}
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <span className="text-sm font-medium text-gray-500">
                        {item.name}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Volver al sitio */}
          <Link
            href="/"
            className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Volver al sitio</span>
          </Link>

          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md transition-colors">
            <BellIcon className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-400 rounded-full"></span>
          </button>

          {/* Settings */}
          <Link
            href="/mi-perfil/configuracion"
            className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md transition-colors"
          >
            <CogIcon className="h-5 w-5" />
          </Link>

          {/* User menu */}
          <div className="relative group">
            <button className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 transition-colors">
              <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user?.firstName?.[0]}{user?.firstLastName?.[0]}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            </button>

            {/* Dropdown menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-1">
                <Link
                  href="/mi-perfil/datos-personales"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Mi Perfil
                </Link>
                <Link
                  href="/mi-perfil/configuracion"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Configuración
                </Link>
                <hr className="my-1" />
                <Link
                  href="/"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Volver al sitio
                </Link>
                <button
                  onClick={() => {
                    logout();
                    router.push('/');
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 