-- ลีซอ ฟุตบอลลีก: ทีม ลีก บอลถ้วย ใช้บัญชีเดิมจาก tr_players / tr_sessions
-- ตารางใหม่เปิด RLS โดยไม่มี policy และถอนสิทธิ์ตรง เข้าได้ผ่านฟังก์ชันด้านล่างเท่านั้น
create table if not exists public.fb_teams (
  player_id uuid primary key references public.tr_players(id) on delete cascade,
  team jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.fb_comps (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  kind text not null check (kind in ('league', 'cup')),
  format text not null check (format in ('futsal', 'seven', 'eleven')),
  owner uuid not null references public.tr_players(id) on delete cascade,
  started boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.fb_members (
  comp_id uuid not null references public.fb_comps(id) on delete cascade,
  player_id uuid not null references public.tr_players(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (comp_id, player_id)
);
create table if not exists public.fb_fixtures (
  id uuid primary key default gen_random_uuid(),
  comp_id uuid not null references public.fb_comps(id) on delete cascade,
  slot int not null,
  round int not null,
  home uuid references public.tr_players(id) on delete cascade,
  away uuid references public.tr_players(id) on delete cascade,
  next_slot int,
  next_side int,
  scheduled_at timestamptz,
  home_score int,
  away_score int,
  home_pens int,
  away_pens int,
  stats jsonb,
  played_at timestamptz,
  reported_by uuid,
  unique (comp_id, slot)
);
alter table public.fb_teams enable row level security;
alter table public.fb_comps enable row level security;
alter table public.fb_members enable row level security;
alter table public.fb_fixtures enable row level security;
revoke all on public.fb_teams, public.fb_comps, public.fb_members, public.fb_fixtures from anon, authenticated;

create or replace function public.fb_uid(p_token text) returns uuid
language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid;
begin
  select player_id into v from tr_sessions where token = p_token;
  if v is null then raise exception 'not_logged_in'; end if;
  return v;
end $$;

create or replace function public.fb_save_team(p_token text, p_team jsonb) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token);
begin
  if p_team is null or jsonb_typeof(p_team) <> 'object' or length(p_team::text) > 20000 then raise exception 'bad_value'; end if;
  insert into fb_teams(player_id, team) values (v, p_team)
  on conflict (player_id) do update set team = excluded.team, updated_at = now();
end $$;

create or replace function public.fb_get_team(p_token text) returns json
language sql stable security definer set search_path to 'public' as $$
  select json_build_object('team', team, 'at', (extract(epoch from updated_at) * 1000)::bigint) from fb_teams where player_id = fb_uid(p_token);
$$;

create or replace function public.fb_comp_create(p_token text, p_name text, p_kind text, p_format text) returns text
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); v_code text; v_id uuid; abc text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
begin
  p_name := btrim(coalesce(p_name, ''));
  if char_length(p_name) < 1 or char_length(p_name) > 40 then raise exception 'bad_value'; end if;
  if (select count(*) from fb_comps where owner = v) >= 20 then raise exception 'full'; end if;
  loop
    v_code := '';
    for i in 1..6 loop v_code := v_code || substr(abc, 1 + floor(random() * length(abc))::int, 1); end loop;
    exit when not exists (select 1 from fb_comps where code = v_code);
  end loop;
  insert into fb_comps(code, name, kind, format, owner) values (v_code, p_name, p_kind, p_format, v) returning id into v_id;
  insert into fb_members(comp_id, player_id) values (v_id, v);
  return v_code;
end $$;

create or replace function public.fb_comp_join(p_token text, p_code text) returns text
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); c fb_comps;
begin
  select * into c from fb_comps where code = upper(btrim(p_code)) for update;
  if c.id is null then raise exception 'not_found'; end if;
  if exists (select 1 from fb_members where comp_id = c.id and player_id = v) then return c.code; end if;
  if c.started then raise exception 'already_started'; end if;
  if (select count(*) from fb_members where comp_id = c.id) >= 16 then raise exception 'full'; end if;
  insert into fb_members(comp_id, player_id) values (c.id, v);
  return c.code;
end $$;

create or replace function public.fb_comp_list(p_token text) returns json
language sql stable security definer set search_path to 'public' as $$
  select coalesce(json_agg(x order by x.created_at desc), '[]'::json) from (
    select c.code, c.name, c.kind, c.format, c.started, c.created_at,
      (select count(*) from fb_members m2 where m2.comp_id = c.id) as members
    from fb_comps c join fb_members m on m.comp_id = c.id
    where m.player_id = fb_uid(p_token)
  ) x;
$$;

-- ดูรายละเอียดได้เฉพาะคนที่อยู่ในรายการนั้น
create or replace function public.fb_comp_get(p_token text, p_code text) returns json
language plpgsql stable security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); c fb_comps;
begin
  select * into c from fb_comps where code = upper(btrim(p_code));
  if c.id is null then raise exception 'not_found'; end if;
  if not exists (select 1 from fb_members where comp_id = c.id and player_id = v) then raise exception 'not_allowed'; end if;
  return json_build_object(
    'code', c.code, 'name', c.name, 'kind', c.kind, 'format', c.format, 'started', c.started, 'owner', c.owner,
    'members', (select coalesce(json_agg(json_build_object('id', p.id, 'username', p.username,
        'team', t.team->>'name', 'code', t.team->>'code', 'crest', t.team->'crest') order by m.joined_at), '[]'::json)
      from fb_members m join tr_players p on p.id = m.player_id left join fb_teams t on t.player_id = p.id where m.comp_id = c.id),
    'fixtures', (select coalesce(json_agg(json_build_object('id', f.id, 'slot', f.slot, 'round', f.round, 'home', f.home, 'away', f.away,
        'at', f.scheduled_at, 'hs', f.home_score, 'as', f.away_score, 'hp', f.home_pens, 'ap', f.away_pens, 'played', f.played_at is not null) order by f.slot), '[]'::json)
      from fb_fixtures f where f.comp_id = c.id)
  );
end $$;

create or replace function public.fb_comp_start(p_token text, p_code text, p_fixtures jsonb) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); c fb_comps; f jsonb; h uuid; a uuid;
begin
  select * into c from fb_comps where code = upper(btrim(p_code)) for update;
  if c.id is null then raise exception 'not_found'; end if;
  if c.owner <> v then raise exception 'not_allowed'; end if;
  if c.started then raise exception 'already_started'; end if;
  if (select count(*) from fb_members where comp_id = c.id) < 2 then raise exception 'need_players'; end if;
  if jsonb_typeof(p_fixtures) <> 'array' or jsonb_array_length(p_fixtures) > 240 then raise exception 'bad_value'; end if;
  for f in select * from jsonb_array_elements(p_fixtures) loop
    h := (f->>'home')::uuid; a := (f->>'away')::uuid;
    if (h is not null and not exists (select 1 from fb_members where comp_id = c.id and player_id = h))
      or (a is not null and not exists (select 1 from fb_members where comp_id = c.id and player_id = a))
      or h = a then raise exception 'bad_value'; end if;
    insert into fb_fixtures(comp_id, slot, round, home, away, next_slot, next_side)
    values (c.id, (f->>'slot')::int, (f->>'round')::int, h, a, (f->>'next_slot')::int, (f->>'next_side')::int);
  end loop;
  update fb_comps set started = true where id = c.id;
end $$;

create or replace function public.fb_fixture_schedule(p_token text, p_fixture uuid, p_at timestamptz) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); n int;
begin
  update fb_fixtures f set scheduled_at = p_at from fb_comps c
  where f.id = p_fixture and c.id = f.comp_id and f.played_at is null and (v = f.home or v = f.away or v = c.owner);
  get diagnostics n = row_count;
  if n = 0 then raise exception 'not_allowed'; end if;
end $$;

create or replace function public.fb_fixture_result(p_token text, p_fixture uuid, p_hs int, p_as int, p_hp int, p_ap int, p_stats jsonb) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); f fb_fixtures; c fb_comps; w uuid;
begin
  select * into f from fb_fixtures where id = p_fixture for update;
  if f.id is null then raise exception 'not_found'; end if;
  select * into c from fb_comps where id = f.comp_id;
  if f.home is null or f.away is null or (v <> f.home and v <> f.away) then raise exception 'not_allowed'; end if;
  if f.played_at is not null then raise exception 'already_played'; end if;
  if p_hs is null or p_as is null or p_hs not between 0 and 99 or p_as not between 0 and 99
    or coalesce(p_hp, 0) not between 0 and 99 or coalesce(p_ap, 0) not between 0 and 99
    or length(coalesce(p_stats, '{}'::jsonb)::text) > 4000 then raise exception 'bad_value'; end if;
  if c.kind = 'cup' and p_hs = p_as and coalesce(p_hp, 0) = coalesce(p_ap, 0) then raise exception 'bad_value'; end if;
  update fb_fixtures set home_score = p_hs, away_score = p_as, home_pens = p_hp, away_pens = p_ap, stats = p_stats, played_at = now(), reported_by = v where id = f.id;
  if c.kind = 'cup' and f.next_slot is not null then
    w := case when p_hs > p_as or (p_hs = p_as and coalesce(p_hp, 0) > coalesce(p_ap, 0)) then f.home else f.away end;
    if f.next_side = 0 then update fb_fixtures set home = w where comp_id = f.comp_id and slot = f.next_slot;
    else update fb_fixtures set away = w where comp_id = f.comp_id and slot = f.next_slot; end if;
  end if;
end $$;

-- เจ้าของรายการล้างผลคู่ที่บันทึกผิด (เฉพาะลีก)
create or replace function public.fb_fixture_reset(p_token text, p_fixture uuid) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); n int;
begin
  update fb_fixtures f set home_score = null, away_score = null, home_pens = null, away_pens = null, stats = null, played_at = null, reported_by = null
  from fb_comps c where f.id = p_fixture and c.id = f.comp_id and c.owner = v and c.kind = 'league';
  get diagnostics n = row_count;
  if n = 0 then raise exception 'not_allowed'; end if;
end $$;

create or replace function public.fb_comp_delete(p_token text, p_code text) returns void
language plpgsql security definer set search_path to 'public' as $$
declare v uuid := fb_uid(p_token); n int;
begin
  delete from fb_comps where code = upper(btrim(p_code)) and owner = v;
  get diagnostics n = row_count;
  if n = 0 then raise exception 'not_allowed'; end if;
end $$;

revoke all on function public.fb_uid(text) from public, anon, authenticated;
