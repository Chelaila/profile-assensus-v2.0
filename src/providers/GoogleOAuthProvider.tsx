'use client'

import { GoogleOAuthProvider } from '@react-oauth/google'
import { env } from '@/config/env'

interface GoogleOAuthProviderProps {
  children: React.ReactNode
}

export default function GoogleOAuthProviderWrapper({ children }: GoogleOAuthProviderProps) {
  const googleClientId = env.NEXT_PUBLIC_GOOGLE_CLIENT_ID

  if (!googleClientId) {
    console.warn('NEXT_PUBLIC_GOOGLE_CLIENT_ID no está configurado. El login con Google no funcionará.')
    // En lugar de devolver children directamente, creamos un provider con un clientId dummy
    // que mostrará un error más claro cuando se intente usar
    return (
      <GoogleOAuthProvider clientId="dummy-client-id">
        {children}
      </GoogleOAuthProvider>
    )
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      {children}
    </GoogleOAuthProvider>
  )
} 