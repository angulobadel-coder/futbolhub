/** Cuentas de demostración públicas (botones del login). Tienen permisos recortados. */
export const DEMO_EMAILS = new Set([
  "director@futbolgestion.demo",
  "entrenador@futbolgestion.demo",
  "acudiente@futbolgestion.demo",
  "jugador@futbolgestion.demo",
]);

export function isDemoEmail(email: string | null | undefined): boolean {
  return !!email && DEMO_EMAILS.has(email.toLowerCase());
}
