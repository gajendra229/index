create table if not exists public.post_views (
  post_id text primary key check (post_id ~ '^[A-Za-z0-9_-]{1,100}$'),
  view_count bigint not null default 0 check (view_count >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.post_ratings (
  post_id text not null check (post_id ~ '^[A-Za-z0-9_-]{1,100}$'),
  voter_id uuid not null,
  rating smallint not null check (rating between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (post_id, voter_id)
);

alter table public.post_views enable row level security;
alter table public.post_ratings enable row level security;
revoke all on public.post_views, public.post_ratings from anon, authenticated;

drop function if exists public.get_post_engagement(text, uuid);
create function public.get_post_engagement(p_post_id text, p_voter_id uuid)
returns table (view_count bigint, average_rating numeric, rating_count bigint, voter_rating smallint)
language plpgsql
security definer
stable
set search_path = public, pg_temp
as $$
begin
  if p_post_id is null or p_post_id !~ '^[A-Za-z0-9_-]{1,100}$' then
    raise exception 'Invalid post ID';
  end if;

  return query
  select
    coalesce((select v.view_count from public.post_views v where v.post_id = p_post_id), 0),
    coalesce((select avg(r.rating) from public.post_ratings r where r.post_id = p_post_id), 0::numeric),
    coalesce((select count(*) from public.post_ratings r where r.post_id = p_post_id), 0),
    (select r.rating from public.post_ratings r where r.post_id = p_post_id and r.voter_id = p_voter_id);
end;
$$;

drop function if exists public.record_post_view(text);
create function public.record_post_view(p_post_id text)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_count bigint;
begin
  if p_post_id is null or p_post_id !~ '^[A-Za-z0-9_-]{1,100}$' then
    raise exception 'Invalid post ID';
  end if;

  insert into public.post_views (post_id, view_count)
  values (p_post_id, 1)
  on conflict (post_id) do update
    set view_count = public.post_views.view_count + 1,
        updated_at = now()
  returning view_count into current_count;

  return current_count;
end;
$$;

drop function if exists public.submit_post_rating(text, uuid, integer);
create function public.submit_post_rating(p_post_id text, p_voter_id uuid, p_rating integer)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if p_post_id is null or p_post_id !~ '^[A-Za-z0-9_-]{1,100}$' then
    raise exception 'Invalid post ID';
  end if;
  if p_voter_id is null then
    raise exception 'A voter ID is required';
  end if;
  if p_rating is null or p_rating < 1 or p_rating > 5 then
    raise exception 'Rating must be between 1 and 5';
  end if;

  insert into public.post_ratings (post_id, voter_id, rating)
  values (p_post_id, p_voter_id, p_rating)
  on conflict (post_id, voter_id) do update
    set rating = excluded.rating,
        updated_at = now();
end;
$$;

revoke all on function public.get_post_engagement(text, uuid) from public;
revoke all on function public.record_post_view(text) from public;
revoke all on function public.submit_post_rating(text, uuid, integer) from public;
grant execute on function public.get_post_engagement(text, uuid) to anon, authenticated;
grant execute on function public.record_post_view(text) to anon, authenticated;
grant execute on function public.submit_post_rating(text, uuid, integer) to anon, authenticated;
