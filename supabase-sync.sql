-- Run in the SQL Editor of the dedicated Supabase project.
-- Replace OWNER_EMAIL before executing. Existing local data is imported explicitly in the app.
begin;
create table public.athar_access (
  group_id uuid not null,
  email text not null check (email = lower(trim(email))),
  role text not null check (role in ('owner','editor','viewer')),
  primary key (group_id, email)
);
alter table public.athar_access enable row level security;
revoke all on public.athar_access from anon, authenticated;

create function public.athar_role(gid uuid) returns text
language sql stable security definer set search_path = '' as $$
  select a.role from public.athar_access a
  where a.group_id = gid and a.email = lower(auth.jwt()->>'email')
    and auth.uid() is not null
$$;
revoke all on function public.athar_role(uuid) from public;
grant execute on function public.athar_role(uuid) to authenticated;
grant select on public.athar_access to authenticated;
create policy access_owner_read on public.athar_access for select to authenticated
using (public.athar_role(group_id) = 'owner' or email = lower(auth.jwt()->>'email'));

create table public.athar_state (
  group_id uuid primary key,
  payload jsonb,
  version bigint not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null,
  check (payload is null or (jsonb_typeof(payload)='object'
    and payload ?& array['transactions','categories','members','charities','messages']
    and jsonb_typeof(payload->'transactions')='array'
    and jsonb_typeof(payload->'categories')='array'
    and jsonb_typeof(payload->'members')='array'
    and jsonb_typeof(payload->'charities')='array'
    and jsonb_typeof(payload->'messages')='array'
    and octet_length(payload::text) <= 2097152))
);
alter table public.athar_state enable row level security;
revoke all on public.athar_state from anon, authenticated;
grant select on public.athar_state to authenticated;
grant update(payload, version) on public.athar_state to authenticated;
create policy state_read on public.athar_state for select to authenticated
using (public.athar_role(group_id) is not null);
create policy state_write on public.athar_state for update to authenticated
using (public.athar_role(group_id) in ('owner','editor')
  and (payload is not null or public.athar_role(group_id)='owner'))
with check (public.athar_role(group_id) in ('owner','editor') and payload is not null);

create table public.athar_history (
  group_id uuid not null,
  version bigint not null,
  payload jsonb,
  updated_at timestamptz not null,
  updated_by uuid,
  primary key (group_id, version)
);
alter table public.athar_history enable row level security;
revoke all on public.athar_history from anon, authenticated;
grant select on public.athar_history to authenticated;
create policy history_owner_read on public.athar_history for select to authenticated
using (public.athar_role(group_id)='owner');

create function public.athar_record_revision() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.version <> old.version + 1 then
    raise exception 'Version must advance by one';
  end if;
  if old.payload is not null then
    insert into public.athar_history values
      (old.group_id, old.version, old.payload, old.updated_at, old.updated_by);
  end if;
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;
revoke all on function public.athar_record_revision() from public;
create trigger record_revision before update on public.athar_state
for each row execute function public.athar_record_revision();

create function public.athar_grant_access(gid uuid, member_email text, member_role text)
returns void language plpgsql security definer set search_path = '' as $$
declare normalized text := lower(trim(member_email));
begin
  if public.athar_role(gid) is distinct from 'owner' then
    raise exception 'Only the owner can manage access' using errcode='42501';
  end if;
  if member_role not in ('editor','viewer') or member_role is null
    or normalized is null or normalized !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'Invalid email or role';
  end if;
  if exists(select 1 from public.athar_access where group_id=gid and email=normalized and role='owner') then
    raise exception 'Owner access cannot be changed here';
  end if;
  insert into public.athar_access values (gid,normalized,member_role)
  on conflict (group_id,email) do update set role=excluded.role;
end $$;

create function public.athar_revoke_access(gid uuid, member_email text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.athar_role(gid) is distinct from 'owner' then
    raise exception 'Only the owner can manage access' using errcode='42501';
  end if;
  delete from public.athar_access where group_id=gid
    and email=lower(trim(member_email)) and role <> 'owner';
end $$;
revoke all on function public.athar_grant_access(uuid,text,text) from public;
revoke all on function public.athar_revoke_access(uuid,text) from public;
grant execute on function public.athar_grant_access(uuid,text,text) to authenticated;
grant execute on function public.athar_revoke_access(uuid,text) to authenticated;

insert into public.athar_state(group_id) values ('6b1d8fc2-c631-4d28-b583-a0ec78d45348');
do $$ begin
  if 'uaealk523@gmail.com' = 'OWNER_' || 'EMAIL' then
    raise exception 'Replace OWNER_EMAIL with the owner email before running this script';
  end if;
end $$;
insert into public.athar_access values
 ('6b1d8fc2-c631-4d28-b583-a0ec78d45348',lower('uaealk523@gmail.com'),'owner');
alter publication supabase_realtime add table public.athar_state;
commit;
