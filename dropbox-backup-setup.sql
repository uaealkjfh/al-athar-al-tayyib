-- Run once in the dedicated Supabase project's SQL Editor.
begin;
create extension if not exists supabase_vault with schema vault;
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;
create table public.athar_backup_runs (
 id bigint generated always as identity primary key,
 group_id uuid not null,
 started_at timestamptz not null default now(),
 finished_at timestamptz,
 status text not null check(status in ('running','success','failed')),
 file_path text,
 error_code text
);
alter table public.athar_backup_runs enable row level security;
revoke all on public.athar_backup_runs from public,anon,authenticated;
grant select on public.athar_backup_runs to authenticated;
grant all on public.athar_backup_runs to service_role;
grant usage,select on sequence public.athar_backup_runs_id_seq to service_role;
create policy owner_backup_status on public.athar_backup_runs for select to authenticated
 using(public.athar_role(group_id)='owner');

create function public.athar_backup_secret(secret_name text, secret_value text default null)
returns text language plpgsql security definer set search_path='' as $$
declare secret_id uuid; result text;
begin
 if secret_name not in ('athar_dropbox_refresh','athar_dropbox_pkce','athar_backup_job_key') then
  raise exception 'Invalid secret name';
 end if;
 select id into secret_id from vault.secrets where name=secret_name;
 if secret_value is not null then
  if secret_id is null then
   perform vault.create_secret(secret_value,secret_name);
  else
   perform vault.update_secret(secret_id,secret_value);
  end if;
  return null;
 end if;
 select decrypted_secret into result from vault.decrypted_secrets where name=secret_name;
 return result;
end $$;
revoke all on function public.athar_backup_secret(text,text) from public,anon,authenticated;
grant execute on function public.athar_backup_secret(text,text) to service_role;
-- Generate a dedicated job credential; no Supabase admin key is placed in the cron request.
select public.athar_backup_secret('athar_backup_job_key',
  gen_random_uuid()::text || gen_random_uuid()::text);
commit;
-- Scheduling is intentionally a separate step after Dropbox linking and a successful test.
