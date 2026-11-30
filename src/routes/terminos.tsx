import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos de uso — FútbolGestión" },
      { name: "description", content: "Condiciones de uso de la plataforma FútbolGestión para escuelas de fútbol." },
      { property: "og:title", content: "Términos de uso — FútbolGestión" },
      { property: "og:description", content: "Condiciones de uso de FútbolGestión." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link to="/" className="text-sm text-primary">← Volver</Link>
      <h1 className="mt-6 text-3xl font-bold">Términos de uso</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>FútbolGestión es una plataforma privada: el acceso se otorga mediante invitaciones emitidas por la escuela o por el administrador de la plataforma.</p>
        <p>Cada escuela es responsable de la veracidad de la información que registra y de contar con la autorización de las familias para tratar los datos de menores.</p>
        <p>Los planes se cobran de forma mensual o anual según el plan elegido. La suscripción puede cancelarse en cualquier momento.</p>
        <p>Está prohibido compartir credenciales o intentar acceder a información de otras escuelas.</p>
      </div>
    </main>
  ),
});
