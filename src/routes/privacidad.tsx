import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad — FútbolGestión" },
      { name: "description", content: "Cómo FútbolGestión trata los datos de escuelas, familias y jugadores." },
      { property: "og:title", content: "Política de privacidad — FútbolGestión" },
      { property: "og:description", content: "Tratamiento de datos personales en FútbolGestión." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link to="/" className="text-sm text-primary">← Volver</Link>
      <h1 className="mt-6 text-3xl font-bold">Política de privacidad</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>FútbolGestión recopila los datos que cada escuela registra (jugadores, acudientes, entrenadores, asistencia, evaluaciones y pagos) únicamente para prestar el servicio de gestión deportiva.</p>
        <p>La información de cada escuela está aislada y solo es visible para los usuarios autorizados por esa escuela según su rol.</p>
        <p>Los datos enviados en el formulario de demo (nombre, escuela, número de alumnos y WhatsApp) se usan solo para contactarte sobre la plataforma.</p>
        <p>Puedes solicitar la consulta, corrección o eliminación de tus datos escribiéndonos por WhatsApp.</p>
      </div>
    </main>
  ),
});
