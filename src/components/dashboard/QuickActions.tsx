'use client'

import { ReactNode } from 'react'
import Link from 'next/link'

interface QuickAction {
  name: string
  description: string
  icon: ReactNode
  href: string
  color: 'blue' | 'green' | 'purple' | 'orange' | 'red'
}

interface QuickActionsProps {
  actions: QuickAction[]
  title?: string
}

const colorClasses = {
  blue: 'bg-blue-50 text-blue-700 hover:bg-blue-100',
  green: 'bg-green-50 text-green-700 hover:bg-green-100',
  purple: 'bg-purple-50 text-purple-700 hover:bg-purple-100',
  orange: 'bg-orange-50 text-orange-700 hover:bg-orange-100',
  red: 'bg-red-50 text-red-700 hover:bg-red-100'
}

export default function QuickActions({ actions, title = 'Acciones Rápidas' }: QuickActionsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {actions.map((action) => (
          <Link
            key={action.name}
            href={action.href}
            className={`group relative rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors ${colorClasses[action.color]}`}
          >
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                {action.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{action.name}</p>
                <p className="text-xs opacity-75">{action.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
} 