import { isDemoEmail } from "@/lib/demo";
import { useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  Dumbbell,
  FileBarChart,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Medal,
  NotebookPen,
  Mail,
  Megaphone,
  Menu,
  Settings,
  Shield,
  Star,
  Swords,
  Trophy,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useTenant } from "@/lib/tenant";
import { ROLE_LABELS } from "@/lib/api/tenancy";
import type { AppRole } from "@/lib/api/client";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: typeof Users;
  ready: boolean;
}

const MANAGEMENT: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, ready: true },
  { to: "/jugadores", label: "Jugadores", icon: Users, ready: true },
  { to: "/entrenadores", label: "Entrenadores", icon: UserRound, ready: true },
  { to: "/categorias", label: "Categorías", icon: Shield, ready: true },
  { to: "/equipos", label: "Equipos", icon: Trophy, ready: true },
  { to: "/entrenamientos", label: "Entrenamientos", icon: Dumbbell, ready: true },
  { to: "/entrenamientos", label: "Asistencia", icon: ClipboardCheck, ready: true },
  { to: "/metodologia", label: "Planificar entrenos", icon: NotebookPen, ready: true },
  { to: "/calendario", label: "Calendario", icon: CalendarDays, ready: true },
  { to: "/competiciones", label: "Competiciones", icon: Medal, ready: true },
  { to: "/invitaciones", label: "Invitaciones", icon: Mail, ready: true },
  { to: "#", label: "Partidos", icon: Swords, ready: false },
  { to: "/estadisticas", label: "Estadísticas", icon: BarChart3, ready: true },
  { to: "/evaluaciones", label: "Evaluaciones", icon: Star, ready: true },
  { to: "/pagos", label: "Pagos", icon: CreditCard, ready: true },
  { to: "/comunicaciones", label: "Comunicaciones", icon: Megaphone, ready: true },
  { to: "#", label: "Notificaciones", icon: Bell, ready: false },
  { to: "#", label: "Reportes", icon: FileBarChart, ready: false },
  { to: "/configuracion", label: "Configuración", icon: Settings, ready: true },
];

const COACH_NAV: NavItem[] = [
  { to: "/entrenador", label: "Mi panel", icon: LayoutDashboard, ready: true },
  { to: "/entrenamientos", label: "Entrenamientos", icon: Dumbbell, ready: true },
  { to: "/entrenamientos", label: "Asistencia", icon: ClipboardCheck, ready: true },
  { to: "/metodologia", label: "Planificar entrenos", icon: NotebookPen, ready: true },
  { to: "/jugadores", label: "Mis jugadores", icon: Users, ready: true },
  { to: "/equipos", label: "Mis equipos", icon: Trophy, ready: true },
  { to: "/calendario", label: "Calendario", icon: CalendarDays, ready: true },
  { to: "/competiciones", label: "Competiciones", icon: Medal, ready: true },
  { to: "/comunicaciones", label: "Comunicaciones", icon: Megaphone, ready: true },
  { to: "/evaluaciones", label: "Evaluaciones", icon: Star, ready: true },
  { to: "/estadisticas", label: "Estadísticas", icon: BarChart3, ready: true },
];

const GUARDIAN_NAV: NavItem[] = [
  { to: "/acudiente", label: "Mis hijos y pagos", icon: HeartHandshake, ready: true },
  { to: "/comunicaciones", label: "Comunicaciones", icon: Megaphone, ready: true },
];

const PLAYER_NAV: NavItem[] = [
  { to: "/jugador", label: "Mi portal", icon: Users, ready: true },
  { to: "/jugador", label: "Mis evaluaciones", icon: Star, ready: true },
  { to: "/mis-estadisticas", label: "Mis estadísticas", icon: BarChart3, ready: true },
];

function navFor(role: AppRole | undefined, hasSchool: boolean): NavItem[] {
  if (role === "superadmin") {
    const base: NavItem[] = [
      { to: "/admin", label: "Panel global", icon: Building2, ready: true },
    ];
    return hasSchool ? [...base, ...MANAGEMENT] : base;
  }
  if (role === "coach") return COACH_NAV;
  if (role === "guardian") return GUARDIAN_NAV;
  if (role === "player") return PLAYER_NAV;
  return MANAGEMENT;
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { school, role, memberships, selectSchool, clearSchool, isSuperadmin, user } = useTenant();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const nav = navFor(role, !!school).filter((item) => item.ready);
  const isDemo = isDemoEmail(user?.email);

  async function signOut() {
    try {
      void queryClient.cancelQueries();
      queryClient.clear();
    } catch {
      /* ignore */
    }
    // Cierre local con límite de tiempo: si la llamada se queda colgada, seguimos igual.
    await Promise.race([
      supabase.auth.signOut({ scope: "local" }).catch((e) => console.error(e)),
      new Promise((r) => setTimeout(r, 1500)),
    ]);
    // Garantiza que no quede ninguna sesión guardada en el navegador.
    try {
      for (const store of [window.localStorage, window.sessionStorage]) {
        Object.keys(store)
          .filter((k) => k.startsWith("sb-") || k === "fg.selected-school")
          .forEach((k) => store.removeItem(k));
      }
    } catch {
      /* ignore */
    }
    window.location.replace("/auth");
  }

  return (
    <div className="min-h-screen bg-background">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link to="/" className="font-display text-lg font-semibold tracking-tight">
            Fútbol<span className="text-primary">Gestión</span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(false)}>
            <X className="size-4" />
          </Button>
        </div>

        <div className="px-4 pb-4">
          {memberships.length > 1 || isSuperadmin ? (
            <Select value={school?.id ?? ""} onValueChange={selectSchool}>
              <SelectTrigger className="w-full bg-sidebar-accent text-left">
                <SelectValue placeholder="Panel global" />
              </SelectTrigger>
              <SelectContent>
                {memberships.map((m) => (
                  <SelectItem key={m.school.id} value={m.school.id}>
                    {m.school.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ) : (
            <p className="truncate rounded-md bg-sidebar-accent px-3 py-2 text-sm font-medium">
              {school?.name ?? "Sin escuela"}
            </p>
          )}
          {role ? <p className="mt-2 text-xs text-muted-foreground">{ROLE_LABELS[role]}</p> : null}
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-6">
          {nav.map((item) =>
            item.ready ? (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent",
                  pathname === item.to && "bg-sidebar-accent font-medium text-sidebar-primary",
                )}
              >
                <item.icon className="size-4" />
                {item.label}
              </Link>
            ) : (
              <div
                key={item.label}
                className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground/60"
                title="Módulo en preparación"
              >
                <item.icon className="size-4" />
                <span className="flex-1">{item.label}</span>
                <Badge variant="outline" className="border-border/60 text-[10px] font-normal">
                  pronto
                </Badge>
              </div>
            ),
          )}
        </nav>

        <div className="border-t border-sidebar-border px-4 py-4">
          <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          <Button variant="ghost" size="sm" className="mt-2 w-full justify-start" onClick={signOut}>
            <LogOut className="size-4" /> Cerrar sesión
          </Button>
        </div>
      </aside>

      {open ? (
        <div
          className="fixed inset-0 z-30 bg-background/70 lg:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="lg:pl-64">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3 lg:hidden">
          <Button variant="ghost" size="icon" onClick={() => setOpen(true)}>
            <Menu className="size-4" />
          </Button>
          <span className="font-display font-semibold">
            Fútbol<span className="text-primary">Gestión</span>
          </span>
        </div>

        {isDemo ? (
          <div className="border-b border-border bg-muted/40 px-4 py-1.5 text-center text-xs text-muted-foreground">
            Estás en una cuenta de demostración. Los datos son ficticios.
          </div>
        ) : null}

        {isSuperadmin && school ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/30 bg-primary/10 px-4 py-2 text-sm sm:px-6 lg:px-8">
            <span>
              Estás consultando la escuela <strong>{school.name}</strong> como superadministrador.
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                clearSchool();
                navigate({ to: "/admin" });
              }}
            >
              Volver al panel global
            </Button>
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
