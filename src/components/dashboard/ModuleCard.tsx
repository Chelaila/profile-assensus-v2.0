'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface ModuleCardProps {
  title: string
  description?: string
  icon?: ReactNode
  href?: string
  badge?: string
  children?: ReactNode
  className?: string
  onClick?: () => void
}

export default function ModuleCard({ 
  title, 
  description, 
  icon, 
  href, 
  badge, 
  children, 
  className = '',
  onClick 
}: ModuleCardProps) {
  const CardContent = () => (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="flex-shrink-0">
                {icon}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-gray-900">{title}</h3>
              {description && (
                <p className="mt-1 text-sm text-gray-500">{description}</p>
              )}
            </div>
          </div>
          
          {children && (
            <div className="mt-4">
              {children}
            </div>
          )}
        </div>
        
        {badge && (
          <div className="flex-shrink-0 ml-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {badge}
            </span>
          </div>
        )}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block">
        <CardContent />
      </Link>
    )
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="block w-full text-left">
        <CardContent />
      </button>
    )
  }

  return <CardContent />
} 