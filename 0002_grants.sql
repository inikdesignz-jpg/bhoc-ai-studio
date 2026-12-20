-- BHOC AI Studio, Phase 1 permission fix.
-- Run once in the Supabase SQL Editor, after 0001_foundation.sql.
-- (Already applied to the live project on 2026-12-20.)
--
-- Why: Supabase gave signed-in users no read/write permission on these tables,
-- so the site could not load anything. This gives each role exactly what the
-- row rules (policies) in 0001 expect, and nothing more. The row rules still
-- limit every user to their own rows.

revoke all on all tables in schema public from anon, authenticated;

grant select on profiles to authenticated;
grant update (display_name) on profiles to authenticated;

grant select, delete on projects to authenticated;
grant insert (user_id, title, rights_confirmed_at) on projects to authenticated;
grant update (title) on projects to authenticated;

grant select, insert, update, delete on branding to authenticated;

grant select on videos, jobs, clips to authenticated;

grant select on settings to authenticated;

grant all on all tables in schema public to service_role;
