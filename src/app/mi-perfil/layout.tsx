'use client'

import { ReactNode } from 'react'
import PatientLayout from '@/components/dashboard/PatientLayout'

interface MiPerfilLayoutProps {
  children: ReactNode
}

export default function MiPerfilLayout({ children }: MiPerfilLayoutProps) {
  return (
    <PatientLayout>
      {children}
    </PatientLayout>
  )
} 