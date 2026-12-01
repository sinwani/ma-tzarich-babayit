-- מה צריך בבית: מבנה מאגר הנתונים
-- להדביק את כל הקובץ ב-Supabase: SQL Editor ← New query ← Run.

-- המטלות עצמן
create table if not exists public.items (
  id          text primary key,
  text        text not null,
  list        text not null check (list in ('now', 'projects', 'dreams', 'shabbat')),
  pinned      boolean not null default false,
  sort        double precision not null default 0,
  status      text not null default 'open' check (status in ('open', 'done')),
  done_on     date,
  repeat      text not null default 'none' check (repeat in ('none', 'weekly', 'monthly')),
  repeat_day  smallint,
  next_due    date,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- כל פעם שמשהו סומן כבוצע נכתבת כאן שורה, והיא נשארת לתמיד
create table if not exists public.history (
  id          text primary key,
  item_id     text,
  text        text not null,
  list        text not null,
  done_on     date not null,
  created_at  timestamptz not null default now()
);

create index if not exists history_done_on_idx on public.history (done_on desc);

-- מעדכן לבד את updated_at בכל שינוי
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists items_touch on public.items;
create trigger items_touch before update on public.items
  for each row execute function public.touch_updated_at();

-- הרשאות: רק מי שמחובר (חשבון הבית) יכול לקרוא ולכתוב
alter table public.items   enable row level security;
alter table public.history enable row level security;

drop policy if exists "house items" on public.items;
create policy "house items" on public.items
  for all to authenticated using (true) with check (true);

drop policy if exists "house history" on public.history;
create policy "house history" on public.history
  for all to authenticated using (true) with check (true);

-- עדכון מיידי בין הטלפונים
do $$
begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.history;
exception when duplicate_object then null;
end $$;

-- רשימת "לפני שבת" הבסיסית (רק אם עוד אין)
insert into public.items (id, text, list, sort) values
  ('shabbat-1', 'חלות',          'shabbat', 0),
  ('shabbat-2', 'נרות',          'shabbat', 1),
  ('shabbat-3', 'יין לקידוש',    'shabbat', 2),
  ('shabbat-4', 'פלטה',          'shabbat', 3),
  ('shabbat-5', 'פרחים לשולחן',  'shabbat', 4),
  ('shabbat-6', 'שעון שבת',      'shabbat', 5)
on conflict (id) do nothing;
