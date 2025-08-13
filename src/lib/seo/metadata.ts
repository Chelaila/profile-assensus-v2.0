import { Metadata } from 'next';

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://tudominio.com'),
  title: {
    default: 'Clínica Dental | Tu Sonrisa es Nuestra Prioridad',
    template: '%s | Clínica Dental'
  },
  description: 'Clínica dental especializada en ortodoncia, invisalign y diseño de sonrisa. Atención personalizada y tratamientos de última generación.',
  keywords: ['clínica dental', 'ortodoncia', 'invisalign', 'diseño de sonrisa', 'urgencias dentales'],
  authors: [{ name: 'Tu Clínica Dental' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://tudominio.com',
    siteName: 'Clínica Dental',
  },
  robots: {
    index: true,
    follow: true,
  }
}; 