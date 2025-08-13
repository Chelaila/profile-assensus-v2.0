'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  HomeIcon, 
  UserIcon, 
  CalendarIcon, 
  GiftIcon, 
  DocumentTextIcon,
  CogIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  ArrowLeftIcon,
  CubeIcon
} from '@heroicons/react/24/outline'
import { useAuth } from '@/providers/AuthProvider'

interface NavItem {
  name: string
  href?: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
  children?: NavItem[]
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/mi-perfil/dashboard', icon: HomeIcon },
  { name: 'Mis Datos', href: '/mi-perfil/datos-personales', icon: UserIcon },
  { 
    name: 'Mis Citas', 
    icon: CalendarIcon,
    children: [
      { name: 'Citas', href: '/mi-perfil/citas', icon: CalendarIcon },
      { name: 'Historial', href: '/mi-perfil/citas/historial', icon: ClockIcon },
    ]
  },
  { name: 'Modelos 3D', href: '/mi-perfil/modelos-3d', icon: CubeIcon },
  { name: 'Beneficios', href: '/mi-perfil/beneficios', icon: GiftIcon },
  { name: 'Documentos', href: '/mi-perfil/documentos', icon: DocumentTextIcon },
  { name: 'Configuración', href: '/mi-perfil/configuracion', icon: CogIcon },
]

export default function PatientSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const router = useRouter()

  const isActive = (href: string) => {
    if (href === '/mi-perfil/dashboard') {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  const isParentActive = (item: NavItem) => {
    if (!item.children) return false
    return item.children.some(child => child.href && isActive(child.href))
  }

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev => 
      prev.includes(itemName) 
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    )
  }

  const renderNavItem = (item: NavItem, isMobile = false) => {
    const Icon = item.icon
    const isExpanded = expandedItems.includes(item.name)
    const hasChildren = item.children && item.children.length > 0
    const isItemActive = item.href ? isActive(item.href) : isParentActive(item)

    if (hasChildren) {
      return (
        <div key={item.name}>
          <button
            onClick={() => toggleExpanded(item.name)}
            className={`group w-full flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md transition-colors ${
              isItemActive
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center">
              <Icon className={`mr-3 h-5 w-5 ${
                isItemActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
              }`} />
              {item.name}
            </div>
            {isExpanded ? (
              <ChevronDownIcon className="h-4 w-4 text-gray-400" />
            ) : (
              <ChevronRightIcon className="h-4 w-4 text-gray-400" />
            )}
          </button>
          
          {isExpanded && (
            <div className="ml-4 mt-1 space-y-1">
              {item.children!.map((child) => {
                const ChildIcon = child.icon
                return (
                  <Link
                    key={child.name}
                    href={child.href!}
                    onClick={() => isMobile && setSidebarOpen(false)}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive(child.href!)
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <ChildIcon className={`mr-3 h-4 w-4 ${
                      isActive(child.href!) ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
                    }`} />
                    {child.name}
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        key={item.name}
        href={item.href!}
        onClick={() => isMobile && setSidebarOpen(false)}
        className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
          isItemActive
            ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`}
      >
        <Icon className={`mr-3 h-5 w-5 ${
          isItemActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-gray-500'
        }`} />
        {item.name}
        {item.badge && (
          <span className="ml-auto inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            {item.badge}
          </span>
        )}
      </Link>
    )
  }

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:hidden ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Mi Panel</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-5 px-2">
          <div className="space-y-1">
            {navigation.map((item) => renderNavItem(item, true))}
          </div>
        </nav>

        {/* User info and actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="flex items-center mb-3">
            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user?.firstName?.[0]}{user?.firstLastName?.[0]}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          
          {/* Volver al sitio */}
          <Link
            href="/"
            onClick={() => setSidebarOpen(false)}
            className="w-full flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md transition-colors mb-2"
          >
            <ArrowLeftIcon className="mr-3 h-5 w-5" />
            Volver al sitio
          </Link>
          
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="w-full flex items-center px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:border-r lg:border-gray-200 lg:bg-white lg:pt-5 lg:pb-4">
        <div className="flex items-center flex-shrink-0 px-4">
          <h2 className="text-lg font-semibold text-gray-900">Mi Panel</h2>
        </div>
        
        <nav className="mt-5 flex-1 px-2 space-y-1">
          {navigation.map((item) => renderNavItem(item))}
        </nav>

        {/* User info and actions */}
        <div className="flex-shrink-0 p-4 border-t border-gray-200">
          <div className="flex items-center mb-3">
            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user?.firstName?.[0]}{user?.firstLastName?.[0]}
              </span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">{user?.fullName}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
          </div>
          
          {/* Volver al sitio */}
          <Link
            href="/"
            className="w-full flex items-center px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-md transition-colors mb-2"
          >
            <ArrowLeftIcon className="mr-3 h-5 w-5" />
            Volver al sitio
          </Link>
          
          <button
            onClick={() => {
              logout();
              router.push('/');
            }}
            className="w-full flex items-center px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>
    </>
  )
} 