import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { PLANS, annualPrice, formatCOP, savingsSummary } from "@/lib/rules/pricing";
import { whatsappLink } from "@/lib/contact";

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <div>
      <div className="mt-6 flex items-center gap-3 text-sm">
        <span className={cn(!annual && "text-foreground", annual && "text-muted-foreground")}>Mensual</span>
        <Switch checked={annual} onCheckedChange={setAnnual} aria-label="Facturación anual" />
        <span className={cn(annual ? "text-foreground" : "text-muted-foreground")}>Anual <span className="text-primary">(2 meses gratis)</span></span>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.id} className={cn("relative rounded-2xl border bg-card/70 p-6", p.popular ? "border-primary shadow-lg shadow-primary/10" : "border-border/70")}>
            {p.popular && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">Más popular</span>}
            <h3 className="font-display text-xl font-semibold">{p.name}</h3>
            <p className="mt-4 text-3xl font-bold">{formatCOP(annual ? annualPrice(p.monthly) : p.monthly)}<span className="text-sm font-normal text-muted-foreground"> COP/{annual ? "año" : "mes"}</span></p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <Button asChild className="mt-6 w-full" variant={p.popular ? "default" : "outline"}><a href="#demo">Solicitar demo</a></Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SavingsCalculator() {
  const [students, setStudents] = useState(80);
  const [fee, setFee] = useState(100000);
  const s = savingsSummary(students, fee);
  return (
    <div className="mt-8 grid gap-6 rounded-2xl border border-border/70 bg-card/70 p-6 lg:grid-cols-2">
      <div className="space-y-6">
        <div>
          <Label>Alumnos activos: <span className="text-primary">{students}</span></Label>
          <Slider className="mt-3" min={5} max={400} step={5} value={[students]} onValueChange={(v) => setStudents(v[0] ?? 5)} />
        </div>
        <div>
          <Label htmlFor="fee">Mensualidad por alumno (COP)</Label>
          <Input id="fee" type="number" min={0} step={5000} value={fee} onChange={(e) => setFee(Math.max(0, Number(e.target.value) || 0))} className="mt-2" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
        <Stat label="Recaudo mensual" value={formatCOP(s.revenue)} />
        <Stat label={`Plan ${s.plan.name}`} value={`${formatCOP(s.plan.monthly)}/mes`} />
        <Stat label="Costo sobre tu recaudo" value={`${s.percent.toFixed(1)} %`} highlight />
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/60 p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn("mt-1 font-display text-2xl font-semibold", highlight && "text-primary")}>{value}</p>
    </div>
  );
}

const demoSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre").max(100),
  school_name: z.string().trim().min(2, "Escribe el nombre de la escuela").max(120),
  students: z.coerce.number().int().min(1, "Mínimo 1 alumno").max(100000),
  whatsapp: z.string().trim().regex(/^\+?[0-9 ]{7,20}$/, "WhatsApp no válido"),
});

export function DemoForm() {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get("website")) { setDone(true); return; }
    form.delete("website");
    const parsed = demoSchema.safeParse(Object.fromEntries(form));
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Revisa los datos"); return; }
    setSending(true);
    const { error } = await supabase.from("demo_requests").insert(parsed.data);
    setSending(false);
    if (error) { toast.error(error.message.includes("Ya recibimos") || error.message.includes("muchas solicitudes") ? error.message : "No pudimos enviar tu solicitud. Intenta de nuevo."); return; }
    setDone(true);
  }
  if (done) return <p className="mt-8 rounded-xl border border-primary/40 bg-primary/10 p-6 text-center">¡Gracias! Recibimos tu solicitud y te contactaremos por WhatsApp.</p>;
  return (
    <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-2xl border border-border/70 bg-card/70 p-6 sm:grid-cols-2">
      <Field id="name" label="Nombre" placeholder="Tu nombre" />
      <Field id="school_name" label="Escuela" placeholder="Nombre de la escuela" />
      <Field id="students" label="N.º de alumnos" type="number" placeholder="80" />
      <Field id="whatsapp" label="WhatsApp" type="tel" placeholder="+57 300 000 0000" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <Button type="submit" size="lg" disabled={sending} className="sm:col-span-2">{sending ? "Enviando…" : "Solicitar demo gratis"}</Button>
    </form>
  );
}

function Field({ id, label, ...rest }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <div><Label htmlFor={id}>{label}</Label><Input id={id} name={id} required className="mt-2" {...rest} /></div>;
}

export function WhatsAppFab() {
  return (
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105">
      <MessageCircle className="size-6" />
    </a>
  );
}
