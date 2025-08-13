import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
// Si tienes un componente Map, impórtalo aquí. Si no, usa un placeholder temporal.
// import Map from './Map';

const whatsappNumber = '+56966707209';
const whatsappLink = `https://wa.me/56966707209?text=Hola%20Assensus%2C%20quisiera%20hacer%20una%20consulta.`;
const mapsLink = 'https://www.google.com/maps/place/Av.+La+Dehesa+440,+Lo+Barnechea,+Regi%C3%B3n+Metropolitana,+Chile';
const hoverColor = 'hover:text-[#00bcd4]'; // Cian institucional

const Footer: React.FC = () => {
  return (
    <>
      {/* <Map /> */}
      {/* Footer principal */}
      <footer className="bg-[#0a2a56] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Columna 1: Logo y redes sociales */}
            <div className="flex flex-col items-center space-y-4 text-center">
              <img 
                src="/assets/logo.png" 
                alt="Assensus Clínica Odontológica" 
                className="h-26 w-auto mb-6"
              />
              <div className="flex justify-center space-x-4 w-full">
                <a
                  href="https://www.facebook.com/assensusclinica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  aria-label="Síguenos en Facebook"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                  </svg>
                  <span className="sr-only">Síguenos en Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/assensus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  aria-label="Síguenos en Instagram"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                  </svg>
                  <span className="sr-only">Síguenos en Instagram</span>
                </a>
              </div>
            </div>

            {/* Columna 2: Horario y Centros Radiográficos */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="space-y-3">
                <h3 className="text-base font-semibold mb-3">Horarios de Atención</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex flex-row items-center justify-center lg:justify-start gap-2 text-gray-200">
                    <FaClock className="w-4 h-4 flex-shrink-0" />
                    Lunes a Viernes: <span className="text-gray-300">9:00 - 19:00 hrs</span>
                  </li>
                  <li className="flex flex-row items-center justify-center lg:justify-start gap-2 text-gray-200">
                    <FaClock className="w-4 h-4 flex-shrink-0" />
                    Sábado: <span className="text-gray-300">9:00 - 14:00 hrs</span>
                  </li>
                  <li className="flex flex-row items-center justify-center lg:justify-start gap-2 text-gray-200">
                    <FaClock className="w-4 h-4 flex-shrink-0" />
                    Urgencias: <span className="text-gray-300">24 horas</span>
                  </li>
                </ul>
              </div>

              {/* Centros Radiográficos */}
              <div className="space-y-3">
                <h3 className="text-base font-semibold mb-2">Centros Radiográficos</h3>
                <a
                  href="/radiologia"
                  className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Encuentra tu centro más cercano
                </a>
              </div>
            </div>

            {/* Columna 3: Contacto */}
            <div className="space-y-6 text-center lg:text-left">
              <h3 className="text-base font-semibold mb-2">Contacto y Ubicación</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  >
                    <FaWhatsapp className="w-4 h-4 flex-shrink-0" color="white" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+56966707209"
                    className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  >
                    <FaPhone className="w-4 h-4 flex-shrink-0" />
                    +56 9 66707209
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:clinica@assensus.cl"
                    className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  >
                    <FaEnvelope className="w-4 h-4 flex-shrink-0" />
                    clinica@assensus.cl
                  </a>
                </li>
                <li>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                  >
                    <FaMapMarkerAlt className="w-4 h-4 flex-shrink-0" />
                    Av. La Dehesa 440, of. 316, Lo Barnechea
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 4: Estacionamiento y Legal */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="space-y-6">
                <h3 className="text-base font-semibold mb-2">Estacionamiento</h3>
                <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <text x="12" y="16" textAnchor="middle" fontSize="12" fill="currentColor" fontFamily="Arial, sans-serif">P</text>
                  </svg>
                  <span>Estacionamientos liberados desde el piso -2 al -6</span>
                </div>
              </div>

              {/* Divisor horizontal */}
              <div className="border-t border-gray-700 my-4"></div>

              {/* Términos y Condiciones */}
              <div className="space-y-3">
                <h3 className="text-base font-semibold mb-3">Legal</h3>
                <a
                  href="/terms"
                  className={`flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-200 transition-colors duration-200 ${hoverColor}`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Términos y Condiciones
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Footer secundario (copyright) */}
      <div className="bg-[#0a1a38] text-white py-3">
        <div className="container mx-auto px-4 text-center">
          <p className="text-[10px] sm:text-xs whitespace-nowrap overflow-hidden text-ellipsis">
            &copy; {new Date().getFullYear()} Assensus Clínica Odontológica. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </>
  );
};

export default Footer; 