// Rutas públicas
export const PUBLIC_ROUTES = {
  HOME: '/',
  EQUIPO_CLINICO: '/equipo-clinico',
  ENDODONCIA: '/endodoncia',
  IMPLANTOLOGIA: '/implantologia',
  ODONTOPEDIATRIA: '/odontopediatria',
  ORTODONCIA: '/ortodoncia',
  PERIODONCIA: '/periodoncia',
  INVISALIGN: '/invisalign',
  DISENO_SONRISA: '/diseno-sonrisa',
  URGENCIA_DENTAL: '/urgencia-dental',
} as const

// Rutas de autenticación
export const AUTH_ROUTES = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
} as const

// Rutas privadas
export const PRIVATE_ROUTES = {
  DASHBOARD: '/privado',
  PROFILE: '/privado/perfil',
  APPOINTMENTS: '/privado/citas',
  TREATMENTS: '/privado/tratamientos',
  DOCUMENTS: '/privado/documentos',
} as const

// Navegación principal
export const NAV_LINKS = [
  { name: 'Inicio', href: PUBLIC_ROUTES.HOME },
  { name: 'Equipo Clínico', href: PUBLIC_ROUTES.EQUIPO_CLINICO },
  {
    name: 'Servicios',
    href: '#',
    submenu: [
      { name: 'Endodoncia', href: PUBLIC_ROUTES.ENDODONCIA },
      { name: 'Implantología', href: PUBLIC_ROUTES.IMPLANTOLOGIA },
      { name: 'Odontopediatría', href: PUBLIC_ROUTES.ODONTOPEDIATRIA },
      { name: 'Ortodoncia', href: PUBLIC_ROUTES.ORTODONCIA },
      { name: 'Periodoncia', href: PUBLIC_ROUTES.PERIODONCIA },
    ].sort((a, b) => a.name.localeCompare(b.name)),
  },
  { name: 'Invisalign', href: PUBLIC_ROUTES.INVISALIGN },
  { name: 'Diseño de Sonrisa', href: PUBLIC_ROUTES.DISENO_SONRISA },
  { name: 'Urgencia Dental', href: PUBLIC_ROUTES.URGENCIA_DENTAL },
] as const

// Enlaces externos
export const EXTERNAL_LINKS = {
  AGENDA: 'https://03abe103a4ae03a8c401c1849d6fad8a6d9f849e.agenda.softwaredentalink.com/agenda/profesional?modalidad=1',
  PHONE: 'tel:+56966707209',
} as const

// Tipos
export type PublicRoute = typeof PUBLIC_ROUTES[keyof typeof PUBLIC_ROUTES]
export type AuthRoute = typeof AUTH_ROUTES[keyof typeof AUTH_ROUTES]
export type PrivateRoute = typeof PRIVATE_ROUTES[keyof typeof PRIVATE_ROUTES] 