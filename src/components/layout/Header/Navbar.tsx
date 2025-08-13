'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { Bars3Icon, XMarkIcon, ChevronDownIcon, CalendarDaysIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import LedStrip from '@/components/UI/Ledstrip'
import { ToggleNav } from '@/components/UI/ToggleNav'
import SidebarMobile from './SidebarMobile'
import { useAuth } from '@/providers/AuthProvider'

interface NavLink {
  name: string;
  href: string;
  submenu?: NavLink[];
}

const navLinks: NavLink[] = [
  { name: 'Inicio', href: '/' },
  { name: 'Equipo Clínico', href: '/equipo-clinico' },
  {
      name: 'Servicios',
      href: '#',
      submenu: [
          { name: 'Endodoncia', href: '/endodoncia' },
          { name: 'Implantología', href: '/implantologia' },
          { name: 'Odontopediatría', href: '/odontopediatria' },
          { name: 'Ortodoncia', href: '/ortodoncia' },
          { name: 'Periodoncia', href: '/periodoncia' },
      ].sort((a, b) => a.name.localeCompare(b.name)),
  },
  { name: 'Invisalign', href: '/invisalign' },
  { name: 'Diseño de Sonrisa', href: '/diseno-sonrisa' },
  { name: 'Urgencia Dental', href: '/urgencia-dental' },
];

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAccessOpen, setIsAccessOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const accessRef = useRef<HTMLDivElement>(null);

  // Usar el contexto global de autenticación
  const { user, logout, isAuthenticated } = useAuth();

  // Cerrar dropdowns al hacer click fuera
  useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
          if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
              setIsServicesOpen(false);
          }
          if (accessRef.current && !accessRef.current.contains(event.target as Node)) {
              setIsAccessOpen(false);
          }
      }

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determinar el estado del botón de acceso
  const getAccessButtonState = () => {
    if (!isAuthenticated || !user) {
      return { text: 'Acceder', href: '/auth/login', showDropdown: true }
    }
    
    if (!user.isVerified) {
      return { text: 'Verificar', href: '/auth/verification-page', showDropdown: false }
    }
    
    return { text: user.fullName || user.firstName || 'Mi Panel', href: '/mi-perfil', showDropdown: true }
  }

  const accessState = getAccessButtonState()

  const handleLogout = () => {
    logout();
    // Redirigir a la página principal
    window.location.href = '/';
  };

  return (
    <>
      <header className="fixed w-full z-30 bg-[#2c67b9] backdrop-blur-md shadow-lg">
          <div className="container mx-auto px-4">
              <nav className="flex justify-between items-center h-16 md:h-20">
                  {/* Logo */}
                  <div className="flex items-center h-full">
                      <Link href="/" className="flex items-center h-full py-2 md:py-3">
                        <div className="flex items-center h-full max-h-full max-w-[120px] md:max-w-[160px] overflow-hidden">
                          <Image
                            src="/assets/logo.png"
                            alt="Assensus Dental"
                            width={240}
                            height={104}
                            style={{ width: 'auto', height: 'auto' }}
                            className="w-full h-full max-h-full object-contain"
                            priority
                          />
                        </div>
                      </Link>
                  </div>

                  {/* Desktop Navigation */}
                  <div className="hidden lg:flex lg:items-center lg:space-x-4">
                      {navLinks.map((link) => (
                          link.submenu ? (
                              <div key={link.name} className="relative" ref={servicesRef}>
                                  <button
                                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                                      className="flex items-center text-white hover:text-blue-100 px-2 py-2 text-sm font-medium transition-colors duration-200"
                                  >
                                      {link.name}
                                      <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                                  </button>
                                  
                                  {isServicesOpen && (
                                      <div className="absolute left-0 top-full mt-2 w-56 rounded-xl shadow-lg bg-white ring-1 ring-black/5 border border-gray-100 z-[60]">
                                          <div className="py-2">
                                              {link.submenu.map((item) => (
                                                  <Link
                                                      key={item.name}
                                                      href={item.href}
                                                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
                                                      onClick={() => setIsServicesOpen(false)}
                                                  >
                                                      {item.name}
                                                  </Link>
                                              ))}
                                          </div>
                                      </div>
                                  )}
                              </div>
                          ) : (
                              <Link
                                  key={link.name}
                                  href={link.href}
                                  className="text-white hover:text-blue-100 px-2 py-2 text-sm font-medium transition-colors duration-200"
                                  prefetch={true}
                                  scroll={false}
                              >
                                  {link.name}
                              </Link>
                          )
                      ))}

                      {/* Botón Agendar Hora */}
                      <a
                          href="https://03abe103a4ae03a8c401c1849d6fad8a6d9f849e.agenda.softwaredentalink.com/agenda/profesional?modalidad=1"
                          target="_blank"
                          rel="noopener"
                          className="inline-flex items-center bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg ml-2"
                      >
                          <CalendarDaysIcon className="h-4 w-4 mr-1" />
                          Agendar Hora
                      </a>

                      {/* Panel de Pacientes o Login */}
                      {isAuthenticated ? (
                        <div className="relative" ref={accessRef}>
                          <div>
                            {accessState.showDropdown ? (
                              <>
                                <button
                                  onClick={() => setIsAccessOpen(!isAccessOpen)}
                                  className="flex items-center text-white hover:text-blue-100 px-2 py-2 text-sm font-medium transition-colors duration-200"
                                >
                                  <div className="w-8 h-8 mr-2 rounded-full bg-white/10 flex items-center justify-center">
                                    <UserCircleIcon className="w-6 h-6 text-white" />
                                  </div>
                                  {accessState.text}
                                  <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform duration-200 ${isAccessOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isAccessOpen && (
                                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl shadow-lg bg-white ring-1 ring-black/5 border border-gray-100 z-[60]">
                                    <div className="py-2">
                                      <Link
                                        href={accessState.href}
                                        className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
                                        onClick={() => setIsAccessOpen(false)}
                                      >
                                        {user?.isVerified ? 'Mi Panel' : 'Verificar'}
                                      </Link>
                                      <div className="border-t border-gray-200 my-1"></div>
                                      <button
                                        onClick={handleLogout}
                                        className="w-full text-left block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 transition-colors duration-200"
                                      >
                                        <div className="flex items-center">
                                          <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" />
                                          Cerrar Sesión
                                        </div>
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </>
                            ) : (
                              <Link
                                href={accessState.href}
                                className="flex items-center text-white hover:text-blue-100 px-2 py-2 text-sm font-medium transition-colors duration-200"
                              >
                                <div className="w-8 h-8 mr-2 rounded-full bg-white/10 flex items-center justify-center">
                                  <UserCircleIcon className="w-6 h-6 text-white" />
                                </div>
                                {accessState.text}
                              </Link>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="relative" ref={accessRef}>
                          <div>
                            <button
                              onClick={() => setIsAccessOpen(!isAccessOpen)}
                              className="flex items-center text-white hover:text-blue-100 px-2 py-2 text-sm font-medium transition-colors duration-200"
                            >
                              <div className="w-8 h-8 mr-2 rounded-full bg-white/10 flex items-center justify-center">
                                <UserCircleIcon className="w-6 h-6 text-white" />
                              </div>
                              Acceder
                              <ChevronDownIcon className={`ml-1 h-4 w-4 transition-transform duration-200 ${isAccessOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isAccessOpen && (
                              <div className="absolute right-0 top-full mt-2 w-48 rounded-xl shadow-lg bg-white ring-1 ring-black/5 border border-gray-100 z-[60]">
                                <div className="py-2">
                                  <Link
                                    href="/auth/login"
                                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
                                    onClick={() => setIsAccessOpen(false)}
                                  >
                                    Iniciar Sesión
                                  </Link>
                                  <Link
                                    href="/auth/register"
                                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200"
                                    onClick={() => setIsAccessOpen(false)}
                                  >
                                    Registrarse
                                  </Link>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                  </div>

                  {/* Mobile menu button and avatar */}
                  <div className="flex lg:hidden items-center space-x-1">
                      {isAuthenticated ? (
                        <Link
                          href={accessState.href}
                          className="text-white hover:text-blue-100 p-2 rounded-md transition-colors duration-200"
                        >
                          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            <UserCircleIcon className="w-6 h-6 text-white" />
                          </div>
                        </Link>
                      ) : (
                        <Link
                          href="/auth/login"
                          className="text-white hover:text-blue-100 p-2 rounded-md transition-colors duration-200"
                        >
                          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                            <UserCircleIcon className="w-6 h-6 text-white" />
                          </div>
                        </Link>
                      )}
                      <ToggleNav
                          pressed={isMobileMenuOpen}
                          onPressedChange={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                          size="xl"
                          variant="default"
                          className="text-white hover:text-blue-100 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-in-out"
                          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                      >
                          {isMobileMenuOpen ? (
                              <XMarkIcon className="h-7 w-7 stroke-[2.5] rotate-180 animate-in fade-in-0 zoom-in-95" />
                          ) : (
                              <Bars3Icon className="h-7 w-7 stroke-[2.5] animate-in fade-in-0 zoom-in-95" />
                          )}
                      </ToggleNav>
                  </div>
              </nav>
              {/* LED Strip en el borde inferior, siempre al frente */}
              <div className="absolute bottom-0 left-0 right-0 h-1 z-50 pointer-events-none">
                <LedStrip />
              </div>
          </div>
      </header>
      
      {/* Sidebar Mobile */}
      <SidebarMobile open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  )
} 