'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/layout/Header/Navbar'
import Footer from '@/components/layout/Footer/Footer'

interface LayoutWrapperProps {
  children: React.ReactNode
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname()
  
  // Verificar si estamos en una ruta privada
  const isPrivateRoute = pathname.startsWith('/mi-perfil')

  // Si es una ruta privada, no mostrar Navbar ni Footer
  if (isPrivateRoute) {
    return <>{children}</>
  }

  // Si es una ruta pública, mostrar Navbar y Footer
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </>
  )
} 