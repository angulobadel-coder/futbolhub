export interface Plan { id: string; name: string; limit: number | null; monthly: number; popular?: boolean; features: string[] }

export const PLANS: Plan[] = [
  { id: "semillero", name: "Semillero", limit: 50, monthly: 79000, features: ["Hasta 50 alumnos", "Jugadores, categorías y equipos", "Asistencia y calendario", "Control de pagos"] },
  { id: "pro", name: "Pro", limit: 150, monthly: 149000, popular: true, features: ["Hasta 150 alumnos", "Todo lo de Semillero", "Portal de padres y jugadores", "Torneos, Modo Cancha y evaluaciones", "Alertas de deserción"] },
  { id: "elite", name: "Élite", limit: null, monthly: 279000, features: ["Alumnos ilimitados", "Todo lo de Pro", "Recordatorios por WhatsApp", "Soporte prioritario"] },
];

/** Anual = 10 mensualidades (2 meses gratis). */
export function annualPrice(monthly: number) { return monthly * 10; }

export function planForStudents(students: number): Plan {
  return PLANS.find((p) => p.limit === null || students <= p.limit)!;
}

export function savingsSummary(students: number, fee: number) {
  const revenue = Math.max(0, students) * Math.max(0, fee);
  const plan = planForStudents(Math.max(1, students));
  const percent = revenue > 0 ? (plan.monthly / revenue) * 100 : 0;
  return { revenue, plan, percent };
}

export const formatCOP = (n: number) => "$" + Math.round(n).toLocaleString("es-CO");
