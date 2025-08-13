'use client'

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { 
  ChevronDownIcon, 
  ChevronUpIcon, 
  HomeIcon, 
  UsersIcon, 
  SparklesIcon, 
  LifebuoyIcon, 
  CalendarIcon, 
  PhoneIcon, 
  UserCircleIcon, 
  XMarkIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useAuth } from '@/providers/AuthProvider'
// import Avatar from '../ui/Avatar' // Si tienes este componente

interface Props {
  open: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: '/', label: 'Inicio', icon: <HomeIcon className="w-5 h-5" /> },
  { href: '/equipo-clinico', label: 'Equipo Clínico', icon: <UsersIcon className="w-5 h-5" /> },
  { href: '/invisalign', label: 'Invisalign', icon: <SparklesIcon className="w-5 h-5" /> },
  { href: '/diseno-sonrisa', label: 'Diseño de Sonrisa', icon: <SparklesIcon className="w-5 h-5" /> },
  { href: '/urgencia-dental', label: 'Urgencia Dental', icon: <LifebuoyIcon className="w-5 h-5" /> },
];

// Hook wrapper para manejar errores durante hot reload
function useAuthSafe() {
  try {
    return useAuth();
  } catch (error) {
    console.warn('Auth context not available during hot reload:', error);
    return { user: null, logout: () => {}, isLoading: false };
  }
}

const SidebarMobile: React.FC<Props> = ({ open, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const [serviciosOpen, setServiciosOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Usar el hook useAuth con fallback
  const authContext = useAuthSafe();
  const { user, logout } = authContext;
  
  // Estado local como fallback durante hot reload
  const [localUser, setLocalUser] = useState(null);
  
  // Usar el usuario del contexto o el local como fallback
  const currentUser = user || localUser;
  
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';

  useBodyScrollLock(open);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  // Sincronizar usuario local con el contexto
  useEffect(() => {
    if (user) {
      setLocalUser(user);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    setLocalUser(null);
    onClose();
    window.location.href = '/';
  };

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const handleTouchStart = (e: TouchEvent) => {
      startX.current = e.touches[0].clientX;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (startX.current !== null) {
        const diff = e.touches[0].clientX - startX.current;
        if (diff < -50) {
          onClose();
          startX.current = null;
        }
      }
    };
    const handleTouchEnd = () => {
      startX.current = null;
    };
    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  const menuContent = (
    <div 
      className="fixed inset-0 z-[99999] md:hidden"
      style={{ 
        backgroundColor: 'rgba(10, 42, 86, 0.35)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        height: '100dvh',
        willChange: 'transform'
      }}
      aria-hidden={!open}
    >
      <div 
        className="absolute inset-0" 
        onClick={onClose}
      />
      <nav
        ref={menuRef}
        className={`fixed top-0 left-0 w-64 bg-white shadow-lg rounded-r-2xl p-6 flex flex-col gap-2 transition-all duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } md:hidden`}
        style={{ 
          height: '100dvh',
          width: '16rem',
          backgroundColor: 'white',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          borderRadius: '0 1rem 1rem 0',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          transition: 'all 0.3s ease-in-out',
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          zIndex: 999999,
          willChange: 'transform',
          transformOrigin: 'left center',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <span className="text-xl font-bold text-[#2c67b9]">Assensus</span>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-2 px-2 flex items-center gap-3 text-gray-700 hover:text-[#0a2a56] font-normal relative overflow-hidden transition-all ${
                  pathname === link.href ? 'text-[#00bcd4] font-bold border-r-4 border-[#00bcd4] bg-[#f0fafd]' : ''
                }`}
                onClick={onClose}
                prefetch={true}
                scroll={false}
              >
                {link.icon} {link.label}
              </Link>
            ))}

            <div className="my-2 border-t border-gray-200" />

            {/* Servicios Submenu */}
            <button
              className="w-full flex items-center gap-3 py-2 px-2 text-gray-700 hover:text-[#0a2a56] font-medium relative overflow-hidden focus:outline-none"
              onClick={() => setServiciosOpen(!serviciosOpen)}
            >
              <SparklesIcon className="w-5 h-5" /> Servicios
              {serviciosOpen ? <ChevronUpIcon className="w-4 h-4 ml-auto" /> : <ChevronDownIcon className="w-4 h-4 ml-auto" />}
            </button>
            {serviciosOpen && (
              <div className="ml-7 flex flex-col gap-1">
                {[
                  { label: 'Endodoncia', href: '/endodoncia' },
                  { label: 'Implantología', href: '/implantologia' },
                  { label: 'Odontopediatría', href: '/odontopediatria' },
                  { label: 'Ortodoncia', href: '/ortodoncia' },
                  { label: 'Periodoncia', href: '/periodoncia' },
                ].sort((a, b) => a.label.localeCompare(b.label)).map(link => (
                  <Link 
                    key={link.href}
                    href={link.href}
                    className={`block py-2 px-2 text-gray-700 hover:text-[#0a2a56] font-normal relative overflow-hidden transition-all ${
                      pathname === link.href ? 'text-[#00bcd4] font-bold border-r-4 border-[#00bcd4] bg-[#f0fafd]' : ''
                    }`} 
                    onClick={onClose}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <div className="my-2 border-t border-gray-200" />

            {/* Área de Usuario */}
            {!!currentUser ? (
              <div className="space-y-1">
                <div className="px-2 py-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <UserCircleIcon className="w-5 h-5" />
                    <span>Bienvenido, {currentUser?.fullName || currentUser?.firstName}</span>
                  </div>
                </div>
                <Link
                  href="/mi-perfil"
                  className="block py-2 px-2 flex items-center gap-3 text-gray-700 hover:text-[#0a2a56] font-normal relative overflow-hidden transition-all"
                  onClick={onClose}
                >
                  <UserCircleIcon className="w-5 h-5" />
                  Mi Panel
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left block py-2 px-2 flex items-center gap-3 text-gray-700 hover:text-red-600 font-normal relative overflow-hidden transition-all"
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="space-y-1">
                <Link
                  href="/auth/login"
                  className="block py-2 px-2 flex items-center gap-3 text-gray-700 hover:text-[#0a2a56] font-normal relative overflow-hidden transition-all"
                  onClick={onClose}
                >
                  <UserCircleIcon className="w-5 h-5" />
                  Iniciar Sesión
                </Link>
                <Link
                  href="/auth/register"
                  className="block py-2 px-2 flex items-center gap-3 text-gray-700 hover:text-[#0a2a56] font-normal relative overflow-hidden transition-all"
                  onClick={onClose}
                >
                  <UserCircleIcon className="w-5 h-5" />
                  Registrarse
                </Link>
              </div>
            )}

            <div className="my-2 border-t border-gray-200" />

            {/* Acciones rápidas */}
            <a 
              href="https://03abe103a4ae03a8c401c1849d6fad8a6d9f849e.agenda.softwaredentalink.com/agenda/profesional?modalidad=1" 
              className="block w-full py-2 px-3 bg-[#0a2a56] text-white text-center rounded-lg font-medium hover:bg-[#092244] transition relative overflow-hidden" 
              onClick={onClose}
            >
              <div className="flex items-center justify-center">
                <CalendarIcon className="w-5 h-5 mr-2" />
                <span className="text-sm tracking-wide">Agendar Hora</span>
              </div>
            </a>
            <div className="mt-4 pt-2 border-t border-gray-200" />
            <div className="flex justify-center">
              <a 
                href="tel:+56966707209" 
                className="block w-full py-2 px-3 border border-red-400 text-red-600 text-center rounded-lg font-medium hover:bg-red-50 transition relative overflow-hidden" 
                onClick={onClose}
              >
                <div className="flex items-center justify-center">
                  <PhoneIcon className="w-5 h-5 mr-2" />
                  <span className="text-sm tracking-wide">Urgencia Dental 24/7</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );

  return createPortal(menuContent, document.body);
};

export default SidebarMobile;