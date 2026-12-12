REVOKE EXECUTE ON FUNCTION public.is_school_director(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_school_director(uuid) TO authenticated;

CREATE INDEX IF NOT EXISTS idx_player_guardians_user ON public.player_guardians(user_id);
CREATE INDEX IF NOT EXISTS idx_player_guardians_player ON public.player_guardians(player_id);
CREATE INDEX IF NOT EXISTS idx_payments_player ON public.payments(player_id);
CREATE INDEX IF NOT EXISTS idx_payments_school ON public.payments(school_id);
CREATE INDEX IF NOT EXISTS idx_attendance_player ON public.attendance(player_id);
CREATE INDEX IF NOT EXISTS idx_attendance_session ON public.attendance(session_id);
CREATE INDEX IF NOT EXISTS idx_attendance_school ON public.attendance(school_id);
CREATE INDEX IF NOT EXISTS idx_evaluations_player ON public.player_evaluations(player_id);
CREATE INDEX IF NOT EXISTS idx_sessions_school_date ON public.training_sessions(school_id, session_date);
CREATE INDEX IF NOT EXISTS idx_events_school_date ON public.events(school_id, event_date);
CREATE INDEX IF NOT EXISTS idx_players_school ON public.players(school_id);

CREATE OR REPLACE FUNCTION public.is_demo_account()
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT coalesce((SELECT email FROM auth.users WHERE id = auth.uid()) IN (
    'director@futbolgestion.demo','entrenador@futbolgestion.demo',
    'acudiente@futbolgestion.demo','jugador@futbolgestion.demo'), false);
$$;
REVOKE EXECUTE ON FUNCTION public.is_demo_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_demo_account() TO authenticated;

CREATE OR REPLACE FUNCTION public.block_demo_invitations()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF public.is_demo_account() THEN
    RAISE EXCEPTION 'Las cuentas de demostración no pueden crear invitaciones.';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.block_demo_invitations() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_block_demo_invitations ON public.invitations;
CREATE TRIGGER trg_block_demo_invitations BEFORE INSERT ON public.invitations
  FOR EACH ROW EXECUTE FUNCTION public.block_demo_invitations();

CREATE OR REPLACE FUNCTION public.limit_demo_requests()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF (SELECT count(*) FROM public.demo_requests
      WHERE whatsapp = NEW.whatsapp AND created_at > now() - interval '24 hours') >= 2 THEN
    RAISE EXCEPTION 'Ya recibimos tu solicitud. Te contactaremos pronto.';
  END IF;
  IF (SELECT count(*) FROM public.demo_requests WHERE created_at > now() - interval '1 hour') >= 30 THEN
    RAISE EXCEPTION 'Recibimos muchas solicitudes. Inténtalo más tarde.';
  END IF;
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.limit_demo_requests() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_limit_demo_requests ON public.demo_requests;
CREATE TRIGGER trg_limit_demo_requests BEFORE INSERT ON public.demo_requests
  FOR EACH ROW EXECUTE FUNCTION public.limit_demo_requests();

CREATE OR REPLACE FUNCTION public.reset_demo_data()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  s uuid := '11111111-1111-1111-1111-111111111111';
  t record; pl record; ses record; i int := 0; d date; m int;
BEGIN
  IF auth.uid() IS NOT NULL AND NOT public.is_superadmin() THEN
    RAISE EXCEPTION 'Solo el superadministrador puede regenerar la demo.';
  END IF;

  DELETE FROM attendance WHERE school_id = s;
  DELETE FROM training_session_drills WHERE school_id = s;
  DELETE FROM training_session_feedback WHERE school_id = s;
  DELETE FROM events WHERE school_id = s;
  DELETE FROM training_sessions WHERE school_id = s;
  DELETE FROM payments WHERE school_id = s;
  DELETE FROM player_evaluations WHERE school_id = s;

  FOR t IN SELECT id, category_id, coach_id, name FROM teams WHERE school_id = s ORDER BY name LOOP
    -- historial: 2 sesiones por semana durante 6 semanas
    FOR w IN 1..6 LOOP
      FOREACH m IN ARRAY ARRAY[0, 2] LOOP
        d := current_date - (w * 7) + i + m;
        INSERT INTO training_sessions (school_id, team_id, category_id, coach_id, session_date, start_time, end_time, location, objective, status)
        VALUES (s, t.id, t.category_id, t.coach_id, d, '16:00', '17:30', 'Cancha principal', 'Trabajo técnico y táctico', 'realizado')
        RETURNING id INTO ses;
        INSERT INTO attendance (school_id, session_id, player_id, status)
        SELECT s, ses.id, p.id,
          CASE WHEN random() < (CASE WHEN p.full_name IN ('Samuel Demo Ríos','Nicolás Demo Peña') THEN 0.5 ELSE 0.9 END)
               THEN 'presente'::attendance_status
               WHEN random() < 0.5 THEN 'justificado'::attendance_status
               ELSE 'ausente'::attendance_status END
        FROM players p WHERE p.school_id = s AND p.team_id = t.id;
      END LOOP;
    END LOOP;
    -- próximos 10 días
    FOREACH m IN ARRAY ARRAY[1, 4, 8] LOOP
      INSERT INTO training_sessions (school_id, team_id, category_id, coach_id, session_date, start_time, end_time, location, objective, status)
      VALUES (s, t.id, t.category_id, t.coach_id, current_date + m + i, '16:00', '17:30', 'Cancha principal',
              (ARRAY['Posesión y circulación','Definición y remate','Presión tras pérdida'])[1 + (m % 3)], 'programado');
    END LOOP;
    i := i + 1;
  END LOOP;

  INSERT INTO events (school_id, team_id, type, title, event_date, start_time, location, notes) VALUES
    (s, '44444444-0000-0000-0000-000000000002', 'partido', 'Amistoso Sub-12 vs. Club Andes', current_date + 6, '09:00', 'Estadio municipal', 'Presentarse 45 minutos antes'),
    (s, NULL, 'torneo', 'Torneo Copa Futuro', current_date + 13, '08:00', 'Complejo deportivo', 'Participan todas las categorías'),
    (s, NULL, 'reunion', 'Reunión de padres', current_date + 9, '18:30', 'Sede administrativa', NULL);

  FOR pl IN SELECT id FROM players WHERE school_id = s LOOP
    INSERT INTO payments (school_id, player_id, concept, period, amount, due_date, paid_at, method) VALUES
      (s, pl.id, 'Mensualidad', to_char(current_date - 60, 'YYYY-MM'), 150000, current_date - 50, current_date - 52, 'transferencia'),
      (s, pl.id, 'Mensualidad', to_char(current_date - 30, 'YYYY-MM'), 150000, current_date - 20, NULL, NULL),
      (s, pl.id, 'Mensualidad', to_char(current_date, 'YYYY-MM'), 150000, current_date + 5, NULL, NULL);
    INSERT INTO player_evaluations (school_id, player_id, period, evaluated_on, technique, tactics, physical, attitude, strengths, improvements) VALUES
      (s, pl.id, 'Diagnóstico inicial', current_date - 75, 2 + floor(random()*2)::int, 2 + floor(random()*2)::int, 2 + floor(random()*2)::int, 3 + floor(random()*2)::int, 'Buena disposición', 'Control orientado'),
      (s, pl.id, 'Mensual', current_date - 40, 3 + floor(random()*2)::int, 2 + floor(random()*3)::int, 3 + floor(random()*2)::int, 3 + floor(random()*3)::int, 'Mejora en pase corto', 'Lectura de juego'),
      (s, pl.id, 'Trimestral', current_date - 8, 3 + floor(random()*3)::int, 3 + floor(random()*3)::int, 3 + floor(random()*3)::int, 4 + floor(random()*2)::int, 'Liderazgo en cancha', 'Pierna no hábil');
  END LOOP;
END $$;
REVOKE EXECUTE ON FUNCTION public.reset_demo_data() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.reset_demo_data() TO authenticated;

CREATE EXTENSION IF NOT EXISTS pg_cron;
SELECT cron.schedule('reset-demo-data-weekly', '0 8 * * 1', 'SELECT public.reset_demo_data()');