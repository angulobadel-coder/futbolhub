import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { AlertTriangle, Bell, Building2, ClipboardCheck, CreditCard, MessageCircle, Shield, Timer, Trophy, Users, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DemoForm, Pricing, SavingsCalculator, WhatsAppFab } from "@/components/landing/sections";
import { whatsappLink } from "@/lib/contact";
import heroImage from "@/assets/hero-cancha.jpg";

type Item = { icon: LucideIcon; title: string; text: string };

const PROBLEMS: Item[] = [
  { icon: CreditCard, title: "Pagos atrasados", text: "Mensualidades que se olvidan y cartera que nadie sigue a tiempo." },
  { icon: ClipboardCheck, title: "Asistencia en papel", text: "Planillas que se pierden y datos imposibles de analizar." },
  { icon: AlertTriangle, title: "Deserción sin detectar", text: "Jugadores que dejan de venir y te enteras cuando ya se fueron." },
];
const DIFFERENTIATORS: Item[] = [
  { icon: Trophy, title: "Torneos estilo Champions", text: "Grupos, tablas y llaves eliminatorias hasta la final." },
  { icon: Users, title: "Portal de padres", text: "Las familias ven asistencia, evaluaciones y pagos de sus hijos." },
  { icon: Timer, title: "Modo Cancha", text: "Planifica la sesión y dirígela con cronómetro desde el celular." },
  { icon: Bell, title: "Alertas de deserción", text: "Aviso automático cuando un jugador baja del umbral de asistencia." },
  { icon: MessageCircle, title: "Recordatorios por WhatsApp", text: "Avisos directos al WhatsApp de las familias." },
];
const STEPS = [
  { title: "Solicita tu demo", text: "Te contactamos por WhatsApp y activamos tu escuela." },
  { title: "Carga tu escuela", text: "Registra categorías, equipos, jugadores e invita a tu equipo." },
  { title: "Opera y decide", text: "Toma asistencia, cobra mensualidades y sigue los indicadores." },
];
const ROLES: Item[] = [
  { icon: Building2, title: "Director", text: "Controla pagos, jugadores, entrenadores e indicadores de la escuela." },
  { icon: ClipboardCheck, title: "Entrenador", text: "Planifica entrenamientos, toma asistencia y evalúa a sus jugadores." },
  { icon: Users, title: "Acudiente", text: "Sigue el progreso, la agenda y los pagos de sus hijos." },
  { icon: Shield, title: "Jugador", text: "Consulta su asistencia, evaluaciones y estadísticas." },
];
const FAQ = [
  { q: "¿Necesito instalar algo?", a: "No. Funciona desde el navegador del computador o del celular." },
  { q: "¿Mis datos están separados de otras escuelas?", a: "Sí. Cada escuela tiene su información aislada y cada usuario solo ve lo que su rol permite." },
  { q: "¿Puedo cambiar de plan?", a: "Sí, puedes subir o bajar de plan cuando tu número de alumnos cambie." },
  { q: "¿Qué incluye el pago anual?", a: "Pagas 10 meses y usas la plataforma 12: dos meses gratis." },
  { q: "¿Cómo entran los padres y entrenadores?", a: "La escuela les envía una invitación y cada uno crea su propia contraseña." },
];

function Section({ id, title, text, band, children }: { id?: string; title: string; text?: string; band?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={band ? "border-y border-border bg-card/40" : undefined}>
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
        {text && <p className="mt-2 max-w-2xl text-muted-foreground">{text}</p>}
        {children}
      </div>
    </section>
  );
}

function Cards({ items, cols }: { items: Item[]; cols: string }) {
  return (
    <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((b) => (
        <div key={b.title} className="rounded-xl border border-border/70 bg-card/70 p-6 transition-colors hover:border-primary/40">
          <span className="inline-flex rounded-lg bg-primary/10 p-2 text-primary"><b.icon className="size-5" /></span>
          <h3 className="mt-4 font-display text-lg font-semibold">{b.title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{b.text}</p>
        </div>
      ))}
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FútbolGestión — Tu escuela de fútbol organizada y al día con los pagos" },
      {
        name: "description",
        content:
          "Centraliza jugadores, entrenamientos, asistencia, pagos, estadísticas y comunicación de tu escuela de fútbol en una plataforma inteligente.",
      },
      { property: "og:title", content: "FútbolGestión — Gestiona tu escuela de fútbol" },
      {
        property: "og:description",
        content:
          "Plataforma inteligente para la gestión integral de escuelas de fútbol: jugadores, asistencia, pagos, estadísticas y comunicación.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <span className="font-display text-xl font-semibold tracking-tight">
          Fútbol<span className="text-primary">Gestión</span>
        </span>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/auth">Iniciar sesión</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/activar">Activar invitación</Link>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img src={heroImage} alt="Entrenamiento de fútbol juvenil bajo luces de estadio" width={1600} height={1000} className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="surface-grid absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">Gestión para escuelas de fútbol</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
              Tu escuela de fútbol, <span className="text-gradient-pitch">organizada y al día con los pagos</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Jugadores, asistencia, mensualidades, torneos y comunicación con las familias en una sola plataforma.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild><a href="#demo">Solicitar demo gratis</a></Button>
            <Button size="lg" variant="secondary" asChild><Link to="/auth">Probar la demo ahora</Link></Button>
              <Button size="lg" variant="secondary" asChild><Link to="/auth">Probar la demo ahora</Link></Button>
              <Button size="lg" variant="outline" asChild>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" /> Escribir por WhatsApp</a>
              </Button>
            </div>
          </div>
        </section>

        <Section title="¿Te suena familiar?" text="Los tres problemas que más le cuestan a una escuela de fútbol.">
          <Cards items={PROBLEMS} cols="lg:grid-cols-3" />
        </Section>

        <Section id="modulos" band title="Lo que nos hace diferentes" text="Herramientas pensadas para el día a día de la cancha.">
          <Cards items={DIFFERENTIATORS} cols="lg:grid-cols-3" />
        </Section>

        <Section title="Cómo funciona" text="Empieza en tres pasos.">
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-border/70 bg-card/70 p-6">
                <span className="font-display text-3xl font-bold text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section band title="Un panel para cada rol" text="Cada persona ve solo lo que le corresponde.">
          <Cards items={ROLES} cols="lg:grid-cols-4" />
        </Section>

        <Section id="planes" title="Planes" text="Precios en pesos colombianos. Sin contratos de permanencia.">
          <Pricing />
        </Section>

        <Section band title="Calcula cuánto te cuesta" text="Compara tu recaudo mensual con el valor del plan.">
          <SavingsCalculator />
        </Section>

        <Section id="demo" title="Solicitar demo" text="Déjanos tus datos y te mostramos la plataforma con tu propia escuela.">
          <DemoForm />
        </Section>

        <Section band title="Preguntas frecuentes">
          <Accordion type="single" collapsible className="mt-8">
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Section>

        <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">Deja las planillas atrás este mes</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">Agenda una demo gratis y organiza tu escuela desde el primer día.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild><a href="#demo">Solicitar demo gratis</a></Button>
            <Button size="lg" variant="outline" asChild><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a></Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            Fútbol<span className="text-primary">Gestión</span>
          </span>
          <nav className="flex gap-4">
            <Link to="/privacidad" className="hover:text-foreground">Política de privacidad</Link>
            <Link to="/terminos" className="hover:text-foreground">Términos</Link>
          </nav>
        </div>
      </footer>
      <WhatsAppFab />
    </div>
  );
}
