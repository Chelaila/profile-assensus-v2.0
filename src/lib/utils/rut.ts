/**
 * Utilidades para manejo de RUT chileno
 * Formato estándar: XXXXXXXX-X (sin puntos, con guión, sin espacios)
 */

/**
 * Limpia y formatea un RUT al formato estándar XXXXXXXX-X
 */
export function formatRut(rut: string): string {
  if (!rut) return '';
  
  // Remover puntos, espacios y guiones
  let clean = rut.replace(/[.\s-]/g, '').toUpperCase();
  
  // Si no tiene dígito verificador, retornar vacío
  if (clean.length < 2) return '';
  
  // Separar número y dígito verificador
  const rutNumber = clean.slice(0, -1);
  const dv = clean.slice(-1);
  
  // Formatear al estándar XXXXXXXX-X
  return `${rutNumber}-${dv}`;
}

/**
 * Valida si un RUT tiene el formato correcto XXXXXXXX-X
 */
export function isValidRutFormat(rut: string): boolean {
  if (!rut) return false;
  
  // Verificar formato XXXXXXXX-X
  return /^\d{7,8}-[0-9kK]$/.test(rut);
}

/**
 * Valida un RUT chileno usando el algoritmo módulo 11
 */
export function validateRut(rut: string): boolean {
  if (!rut) return false;
  
  // Formatear al estándar
  const formattedRut = formatRut(rut);
  
  // Verificar formato
  if (!isValidRutFormat(formattedRut)) {
    return false;
  }
  
  // Separar número y dígito verificador
  const [rutNumber, dv] = formattedRut.split('-');
  
  // Calcular dígito verificador
  const calculatedDv = calculateDv(rutNumber);
  
  // Comparar dígitos verificadores
  return dv.toUpperCase() === calculatedDv;
}

/**
 * Calcula el dígito verificador usando algoritmo módulo 11
 */
function calculateDv(rutNumber: string): string {
  let sum = 0;
  let multiplier = 2;
  
  // Calcular suma ponderada
  for (let i = rutNumber.length - 1; i >= 0; i--) {
    sum += parseInt(rutNumber[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }
  
  // Calcular dígito verificador
  const remainder = sum % 11;
  const dv = 11 - remainder;
  
  // Convertir a string
  if (dv === 11) return '0';
  if (dv === 10) return 'K';
  return dv.toString();
}

/**
 * Normaliza un RUT para entrada de usuario (acepta cualquier formato y lo convierte al estándar dinámico)
 * El guion siempre se coloca antes del último carácter si hay al menos 2 caracteres.
 */
export function normalizeRutInput(input: string): string {
  if (!input) return '';
  // Remover todos los caracteres no válidos excepto números, k, K
  let clean = input.replace(/[^0-9kK]/g, '').toUpperCase();
  // Si hay menos de 2 caracteres, retornar tal cual
  if (clean.length < 2) return clean;
  // Colocar guion antes del último carácter
  return clean.slice(0, -1) + '-' + clean.slice(-1);
}

/**
 * Obtiene solo el número del RUT (sin dígito verificador)
 */
export function getRutNumber(rut: string): string {
  const formatted = formatRut(rut);
  return formatted.split('-')[0] || '';
}

/**
 * Obtiene solo el dígito verificador del RUT
 */
export function getRutDv(rut: string): string {
  const formatted = formatRut(rut);
  return formatted.split('-')[1] || '';
} 