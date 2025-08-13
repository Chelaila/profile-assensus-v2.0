'use client'

import { ReactNode } from 'react'
import PatientSidebar from './PatientSidebar'
import PatientHeader from './PatientHeader'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

interface PatientLayoutProps {
  children: ReactNode
}

export default function PatientLayout({ children }: PatientLayoutProps) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <PatientSidebar />
        
        {/* Main content */}
        <div className="lg:pl-64">
          <PatientHeader />
          
          <main className="py-6">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
} 