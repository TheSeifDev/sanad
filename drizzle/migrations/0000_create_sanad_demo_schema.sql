create extension if not exists pg_trgm;

create type public.app_role as enum ('student', 'rep', 'admin');
create type public.ticket_status as enum ('open', 'triaged', 'in_progress', 'waiting_student', 'resolved', 'closed', 'reopened', 'duplicate_of_known_issue');
create type public.ticket_decision as enum ('already_in_progress', 'route_to', 'escalate_urgent', 'needs_rep', 'needs_info');
create type public.urgency_level as enum ('normal', 'high', 'critical');
create type public.message_author as enum ('student', 'rep', 'ai');
create type public.known_issue_status as enum ('open', 'in_progress', 'resolved');

create table public.cohorts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_ar text not null,
  name_en text not null,
  created_at timestamptz not null default now()
);
grant select on public.cohorts to anon, authenticated;
grant all on public.cohorts to service_role;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(full_name) between 1 and 120),
  cohort_id uuid references public.cohorts(id) on delete restrict,
  preferred_language text not null default 'ar' check (preferred_language in ('ar', 'en')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);
grant select on public.profiles to authenticated;
grant all on public.profiles to service_role;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

create table public.known_issues (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  title_ar text not null,
  title_en text not null,
  summary_ar text not null,
  summary_en text not null,
  status public.known_issue_status not null default 'open',
  created_by uuid references public.profiles(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.known_issues to authenticated;
grant all on public.known_issues to service_role;

create table public.directory_entries (
  id uuid primary key default gen_random_uuid(),
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  title_ar text not null,
  title_en text not null,
  description_ar text not null,
  description_en text not null,
  location_ar text not null,
  location_en text not null,
  steps_ar text[] not null default '{}',
  steps_en text[] not null default '{}',
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.directory_entries to authenticated;
grant all on public.directory_entries to service_role;

create table public.tickets (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  cohort_id uuid not null references public.cohorts(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  matched_known_issue_id uuid references public.known_issues(id) on delete set null,
  matched_directory_entry_id uuid references public.directory_entries(id) on delete set null,
  title text not null check (char_length(title) between 3 and 120),
  details text not null check (char_length(details) between 3 and 4000),
  category text not null default 'general',
  urgent boolean not null default false,
  urgency public.urgency_level not null default 'normal',
  status public.ticket_status not null default 'open',
  decision public.ticket_decision,
  ai_language text check (ai_language in ('ar', 'en')),
  ai_reply text,
  ai_followup_questions text[] not null default '{}',
  ai_confidence numeric check (ai_confidence between 0 and 1),
  ai_model text,
  prompt_version text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.tickets to authenticated;
grant all on public.tickets to service_role;

create table public.ticket_messages (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  author_type public.message_author not null,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
grant select, insert on public.ticket_messages to authenticated;
grant all on public.ticket_messages to service_role;

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  ticket_id uuid references public.tickets(id) on delete cascade,
  known_issue_id uuid references public.known_issues(id) on delete cascade,
  title_ar text not null,
  title_en text not null,
  body_ar text not null,
  body_en text not null,
  dedupe_key text not null unique,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
grant select, update on public.notifications to authenticated;
grant all on public.notifications to service_role;

create table public.ticket_status_events (
  id uuid primary key default gen_random_uuid(),
  ticket_id uuid not null references public.tickets(id) on delete cascade,
  from_status public.ticket_status,
  to_status public.ticket_status not null,
  actor_id uuid references public.profiles(id) on delete set null,
  note text,
  created_at timestamptz not null default now()
);
grant select on public.ticket_status_events to authenticated;
grant all on public.ticket_status_events to service_role;

create index profiles_cohort_id_idx on public.profiles(cohort_id);
create index user_roles_user_role_idx on public.user_roles(user_id, role);
create index known_issues_cohort_status_idx on public.known_issues(cohort_id, status, created_at desc);
create index known_issues_created_by_idx on public.known_issues(created_by);
create index known_issues_title_ar_trgm_idx on public.known_issues using gin (title_ar gin_trgm_ops);
create index known_issues_title_en_trgm_idx on public.known_issues using gin (title_en gin_trgm_ops);
create index directory_entries_cohort_active_idx on public.directory_entries(cohort_id, active, created_at desc);
create index directory_entries_verified_by_idx on public.directory_entries(verified_by);
create index directory_entries_title_ar_trgm_idx on public.directory_entries using gin (title_ar gin_trgm_ops);
create index directory_entries_title_en_trgm_idx on public.directory_entries using gin (title_en gin_trgm_ops);
create index tickets_student_created_idx on public.tickets(student_id, created_at desc);
create index tickets_cohort_inbox_idx on public.tickets(cohort_id, urgency, created_at);
create index tickets_assigned_to_idx on public.tickets(assigned_to);
create index tickets_known_issue_idx on public.tickets(matched_known_issue_id);
create index tickets_directory_idx on public.tickets(matched_directory_entry_id);
create index ticket_messages_ticket_created_idx on public.ticket_messages(ticket_id, created_at);
create index ticket_messages_author_idx on public.ticket_messages(author_id);
create index notifications_user_created_idx on public.notifications(user_id, created_at desc);
create index notifications_ticket_idx on public.notifications(ticket_id);
create index notifications_known_issue_idx on public.notifications(known_issue_id);
create index ticket_status_events_ticket_created_idx on public.ticket_status_events(ticket_id, created_at desc);
create index ticket_status_events_actor_idx on public.ticket_status_events(actor_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.current_cohort_id()
returns uuid language sql stable security definer set search_path = public as $$
  select cohort_id from public.profiles where id = (select auth.uid())
$$;
revoke execute on function public.current_cohort_id() from public, anon;
grant execute on function public.current_cohort_id() to authenticated, service_role;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  requested_cohort uuid;
begin
  begin
    requested_cohort := nullif(new.raw_user_meta_data ->> 'cohort_id', '')::uuid;
  exception when invalid_text_representation then
    requested_cohort := null;
  end;
  if requested_cohort is not null and not exists (select 1 from public.cohorts where id = requested_cohort) then
    requested_cohort := null;
  end if;
  insert into public.profiles (id, full_name, cohort_id, is_demo)
  values (
    new.id,
    left(coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), split_part(coalesce(new.email, 'Student'), '@', 1)), 120),
    requested_cohort,
    coalesce((new.raw_user_meta_data ->> 'is_demo')::boolean, false)
  );
  insert into public.user_roles (user_id, role) values (new.id, 'student');
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.can_access_ticket(_ticket_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.tickets t
    where t.id = _ticket_id and (
      t.student_id = (select auth.uid()) or
      (t.cohort_id = (select public.current_cohort_id()) and (
        (select public.has_role((select auth.uid()), 'rep')) or
        (select public.has_role((select auth.uid()), 'admin'))
      ))
    )
  )
$$;
revoke execute on function public.can_access_ticket(uuid) from public, anon;
grant execute on function public.can_access_ticket(uuid) to authenticated, service_role;

create or replace function public.complete_own_profile(_full_name text, _cohort_id uuid, _language text)
returns public.profiles language plpgsql security definer set search_path = public as $$
declare result public.profiles;
begin
  if char_length(trim(_full_name)) < 1 or char_length(_full_name) > 120 then raise exception 'Invalid name'; end if;
  if _language not in ('ar', 'en') then raise exception 'Invalid language'; end if;
  if not exists (select 1 from public.cohorts where id = _cohort_id) then raise exception 'Invalid cohort'; end if;
  update public.profiles p set full_name = trim(_full_name), preferred_language = _language,
    cohort_id = case when p.cohort_id is null then _cohort_id else p.cohort_id end
  where p.id = (select auth.uid()) returning * into result;
  if result.id is null then raise exception 'Profile not found'; end if;
  return result;
end;
$$;
revoke execute on function public.complete_own_profile(text, uuid, text) from public, anon;
grant execute on function public.complete_own_profile(text, uuid, text) to authenticated, service_role;

create or replace function public.create_ticket(
  _title text, _details text, _category text, _urgent boolean,
  _decision public.ticket_decision, _known_issue_id uuid, _directory_entry_id uuid,
  _language text, _reply text, _followup_questions text[], _confidence numeric,
  _model text, _prompt_version text
) returns public.tickets language plpgsql security definer set search_path = public as $$
declare
  _profile public.profiles;
  _ticket public.tickets;
  _status public.ticket_status;
  _urgency public.urgency_level;
begin
  select * into _profile from public.profiles where id = (select auth.uid());
  if _profile.id is null or _profile.cohort_id is null then raise exception 'Complete your profile first'; end if;
  if char_length(trim(_title)) < 3 or char_length(_title) > 120 then raise exception 'Invalid title'; end if;
  if char_length(trim(_details)) < 3 or char_length(_details) > 4000 then raise exception 'Invalid details'; end if;
  if char_length(_category) > 80 then raise exception 'Invalid category'; end if;
  if _language not in ('ar', 'en') then raise exception 'Invalid language'; end if;
  if _decision = 'already_in_progress' and not exists (
    select 1 from public.known_issues where id = _known_issue_id and cohort_id = _profile.cohort_id and status <> 'resolved'
  ) then raise exception 'Invalid known issue'; end if;
  if _decision = 'route_to' and not exists (
    select 1 from public.directory_entries where id = _directory_entry_id and cohort_id = _profile.cohort_id and active and verified_at is not null
  ) then raise exception 'Invalid directory entry'; end if;
  _status := case when _decision = 'needs_info' then 'waiting_student'::public.ticket_status else 'triaged'::public.ticket_status end;
  _urgency := case when _urgent or _decision = 'escalate_urgent' then 'critical'::public.urgency_level else 'normal'::public.urgency_level end;
  insert into public.tickets (
    student_id, cohort_id, title, details, category, urgent, urgency, status, decision,
    matched_known_issue_id, matched_directory_entry_id, ai_language, ai_reply,
    ai_followup_questions, ai_confidence, ai_model, prompt_version
  ) values (
    _profile.id, _profile.cohort_id, trim(_title), trim(_details), left(coalesce(_category, 'general'), 80),
    _urgent, _urgency, _status, _decision, _known_issue_id, _directory_entry_id,
    _language, left(_reply, 4000), _followup_questions, _confidence, _model, _prompt_version
  ) returning * into _ticket;
  insert into public.ticket_messages (ticket_id, author_id, author_type, body)
  values (_ticket.id, _profile.id, 'student', _ticket.details);
  if _reply is not null and char_length(trim(_reply)) > 0 then
    insert into public.ticket_messages (ticket_id, author_id, author_type, body)
    values (_ticket.id, null, 'ai', _reply);
  end if;
  insert into public.ticket_status_events (ticket_id, from_status, to_status, actor_id, note)
  values (_ticket.id, null, _status, _profile.id, 'Ticket created with validated triage');
  if _urgent or _decision in ('escalate_urgent', 'needs_rep') then
    insert into public.notifications (user_id, ticket_id, title_ar, title_en, body_ar, body_en, dedupe_key)
    select p.id, _ticket.id,
      case when _urgency = 'critical' then 'مشكلة مستعجلة تحتاج تدخل' else 'مشكلة جديدة بانتظار مندوب' end,
      case when _urgency = 'critical' then 'Urgent ticket needs attention' else 'New ticket needs a representative' end,
      _ticket.title, _ticket.title, 'ticket:' || _ticket.id || ':created:' || p.id
    from public.profiles p join public.user_roles r on r.user_id = p.id
    where p.cohort_id = _profile.cohort_id and r.role in ('rep', 'admin');
  end if;
  return _ticket;
end;
$$;
revoke execute on function public.create_ticket(text, text, text, boolean, public.ticket_decision, uuid, uuid, text, text, text[], numeric, text, text) from public, anon;
grant execute on function public.create_ticket(text, text, text, boolean, public.ticket_decision, uuid, uuid, text, text, text[], numeric, text, text) to authenticated, service_role;

create or replace function public.assign_ticket(_ticket_id uuid)
returns public.tickets language plpgsql security definer set search_path = public as $$
declare _ticket public.tickets;
begin
  if not ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin'))) then raise exception 'Forbidden'; end if;
  update public.tickets t set assigned_to = (select auth.uid()), updated_at = now()
  where t.id = _ticket_id and t.cohort_id = (select public.current_cohort_id()) returning * into _ticket;
  if _ticket.id is null then raise exception 'Ticket not found'; end if;
  return _ticket;
end;
$$;
revoke execute on function public.assign_ticket(uuid) from public, anon;
grant execute on function public.assign_ticket(uuid) to authenticated, service_role;

create or replace function public.change_ticket_status(_ticket_id uuid, _next public.ticket_status, _note text)
returns public.tickets language plpgsql security definer set search_path = public as $$
declare _ticket public.tickets; _old public.ticket_status; _valid boolean;
begin
  if not ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin'))) then raise exception 'Forbidden'; end if;
  select * into _ticket from public.tickets where id = _ticket_id and cohort_id = (select public.current_cohort_id()) for update;
  if _ticket.id is null then raise exception 'Ticket not found'; end if;
  _old := _ticket.status;
  _valid := case _old
    when 'open' then _next in ('triaged', 'in_progress', 'waiting_student', 'resolved', 'duplicate_of_known_issue')
    when 'triaged' then _next in ('in_progress', 'waiting_student', 'resolved', 'duplicate_of_known_issue')
    when 'in_progress' then _next in ('waiting_student', 'resolved')
    when 'waiting_student' then _next in ('reopened', 'in_progress', 'resolved')
    when 'reopened' then _next in ('triaged', 'in_progress', 'waiting_student', 'resolved')
    when 'resolved' then _next in ('closed', 'reopened')
    when 'closed' then _next = 'reopened'
    when 'duplicate_of_known_issue' then _next in ('reopened', 'in_progress', 'resolved')
    else false end;
  if not _valid then raise exception 'Invalid status transition'; end if;
  update public.tickets set status = _next, updated_at = now() where id = _ticket_id returning * into _ticket;
  insert into public.ticket_status_events (ticket_id, from_status, to_status, actor_id, note)
  values (_ticket_id, _old, _next, (select auth.uid()), left(_note, 1000));
  insert into public.notifications (user_id, ticket_id, title_ar, title_en, body_ar, body_en, dedupe_key)
  values (_ticket.student_id, _ticket_id, 'تحديث جديد على مشكلتك', 'Your ticket was updated',
    'حالة المشكلة الآن: ' || _next::text, 'Ticket status: ' || _next::text,
    'ticket:' || _ticket_id || ':status:' || _next::text || ':' || now()::text);
  return _ticket;
end;
$$;
revoke execute on function public.change_ticket_status(uuid, public.ticket_status, text) from public, anon;
grant execute on function public.change_ticket_status(uuid, public.ticket_status, text) to authenticated, service_role;

create or replace function public.notify_ticket_message()
returns trigger language plpgsql security definer set search_path = public as $$
declare _ticket public.tickets;
begin
  select * into _ticket from public.tickets where id = new.ticket_id;
  if new.author_type = 'rep' then
    insert into public.notifications (user_id, ticket_id, title_ar, title_en, body_ar, body_en, dedupe_key)
    values (_ticket.student_id, new.ticket_id, 'رد جديد من مندوبك', 'New reply from your representative',
      left(new.body, 240), left(new.body, 240), 'message:' || new.id || ':student');
  elsif new.author_type = 'student' then
    insert into public.notifications (user_id, ticket_id, title_ar, title_en, body_ar, body_en, dedupe_key)
    select p.id, new.ticket_id, 'رد جديد من طالب', 'New student reply', left(new.body, 240), left(new.body, 240),
      'message:' || new.id || ':rep:' || p.id
    from public.profiles p join public.user_roles r on r.user_id = p.id
    where p.cohort_id = _ticket.cohort_id and r.role = 'rep' and p.id <> new.author_id;
  end if;
  return new;
end;
$$;
create trigger on_ticket_message_created after insert on public.ticket_messages for each row execute function public.notify_ticket_message();

create or replace function public.notify_known_issue_resolved()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'resolved' and old.status <> 'resolved' then
    new.resolved_at := now();
    insert into public.notifications (user_id, ticket_id, known_issue_id, title_ar, title_en, body_ar, body_en, dedupe_key)
    select t.student_id, t.id, new.id, 'تم حل مشكلة مرتبطة ببلاغك', 'A linked known issue was resolved',
      new.title_ar, new.title_en, 'known-issue:' || new.id || ':resolved:' || t.student_id
    from public.tickets t where t.matched_known_issue_id = new.id
    on conflict (dedupe_key) do nothing;
  end if;
  return new;
end;
$$;
create trigger on_known_issue_resolved before update on public.known_issues for each row execute function public.notify_known_issue_resolved();

alter table public.cohorts enable row level security;
create policy "Cohorts are publicly listed for signup" on public.cohorts for select to anon, authenticated using (true);

alter table public.profiles enable row level security;
create policy "Users read self and cohort staff read members" on public.profiles for select to authenticated using (
  id = (select auth.uid()) or (cohort_id = (select public.current_cohort_id()) and (
    (select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin'))
  ))
);

alter table public.user_roles enable row level security;
create policy "Users read own roles and admins read cohort roles" on public.user_roles for select to authenticated using (
  user_id = (select auth.uid()) or (
    (select public.has_role((select auth.uid()), 'admin')) and exists (
      select 1 from public.profiles p where p.id = user_id and p.cohort_id = (select public.current_cohort_id())
    )
  )
);

alter table public.tickets enable row level security;
create policy "Students read own and staff read cohort tickets" on public.tickets for select to authenticated using (
  student_id = (select auth.uid()) or (cohort_id = (select public.current_cohort_id()) and (
    (select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin'))
  ))
);

alter table public.ticket_messages enable row level security;
create policy "Participants read ticket messages" on public.ticket_messages for select to authenticated using ((select public.can_access_ticket(ticket_id)));
create policy "Participants write their own messages" on public.ticket_messages for insert to authenticated with check (
  (select public.can_access_ticket(ticket_id)) and author_id = (select auth.uid()) and (
    (author_type = 'student' and exists (select 1 from public.tickets t where t.id = ticket_id and t.student_id = (select auth.uid()))) or
    (author_type = 'rep' and ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin'))))
  )
);

alter table public.notifications enable row level security;
create policy "Users read own notifications" on public.notifications for select to authenticated using (user_id = (select auth.uid()));
create policy "Users mark own notifications read" on public.notifications for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

alter table public.ticket_status_events enable row level security;
create policy "Participants read status history" on public.ticket_status_events for select to authenticated using ((select public.can_access_ticket(ticket_id)));

alter table public.known_issues enable row level security;
create policy "Cohort members read known issues" on public.known_issues for select to authenticated using (cohort_id = (select public.current_cohort_id()));
create policy "Cohort staff create known issues" on public.known_issues for insert to authenticated with check (
  cohort_id = (select public.current_cohort_id()) and ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin')))
);
create policy "Cohort staff update known issues" on public.known_issues for update to authenticated using (
  cohort_id = (select public.current_cohort_id()) and ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin')))
) with check (cohort_id = (select public.current_cohort_id()));
create policy "Cohort staff delete known issues" on public.known_issues for delete to authenticated using (
  cohort_id = (select public.current_cohort_id()) and (select public.has_role((select auth.uid()), 'admin'))
);

alter table public.directory_entries enable row level security;
create policy "Students read verified directory and staff read all" on public.directory_entries for select to authenticated using (
  cohort_id = (select public.current_cohort_id()) and (verified_at is not null or
    (select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin')))
);
create policy "Cohort staff create directory entries" on public.directory_entries for insert to authenticated with check (
  cohort_id = (select public.current_cohort_id()) and ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin')))
);
create policy "Cohort staff update directory entries" on public.directory_entries for update to authenticated using (
  cohort_id = (select public.current_cohort_id()) and ((select public.has_role((select auth.uid()), 'rep')) or (select public.has_role((select auth.uid()), 'admin')))
) with check (cohort_id = (select public.current_cohort_id()));
create policy "Cohort admins delete directory entries" on public.directory_entries for delete to authenticated using (
  cohort_id = (select public.current_cohort_id()) and (select public.has_role((select auth.uid()), 'admin'))
);

insert into public.cohorts (id, slug, name_ar, name_en) values
('10000000-0000-0000-0000-000000000001', 'cs-2027', 'دفعة حاسبات ومعلومات ٢٠٢٧', 'Computer Science Cohort 2027');

insert into public.known_issues (id, cohort_id, title_ar, title_en, summary_ar, summary_en, status) values
('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'تأخر ظهور نتيجة مادة قواعد البيانات', 'Database grades are delayed', 'تم التواصل مع كنترول الكلية والنتيجة قيد المراجعة النهائية.', 'The examination office is completing its final review.', 'in_progress'),
('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'مشكلة تسجيل مادة هندسة البرمجيات', 'Software Engineering registration issue', 'هناك تعارض قديم في النظام ونعمل مع شؤون الطلاب على تصحيحه.', 'A legacy system conflict is being corrected with Student Affairs.', 'in_progress'),
('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'تعطل منصة المحاضرات', 'Lecture platform outage', 'المنصة لا تفتح لبعض الطلاب وفريق تقنية المعلومات يتابع.', 'Some students cannot sign in; IT is investigating.', 'open'),
('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001', 'تأخر بطاقات المكتبة', 'Library cards were delayed', 'تم تسليم البطاقات للمكتبة ويمكن استلامها الآن.', 'Cards have been delivered and are ready for collection.', 'resolved');

insert into public.directory_entries (id, cohort_id, title_ar, title_en, description_ar, description_en, location_ar, location_en, steps_ar, steps_en, verified_at) values
('30000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'تسجيل المواد', 'Course registration', 'لأخطاء التسجيل أو تعديل الجدول الأكاديمي.', 'For registration errors or academic schedule changes.', 'شؤون الطلاب — الدور الأول — مكتب ١٠٣', 'Student Affairs — First floor — Room 103', array['اكتب رقمك الجامعي واسم المادة', 'اذهب إلى شؤون الطلاب في المواعيد الرسمية', 'احتفظ برقم الطلب للمتابعة'], array['Write down your student ID and course name', 'Visit Student Affairs during office hours', 'Keep the request number for follow-up'], now()),
('30000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'مصروفات وإيصالات', 'Fees and receipts', 'للاستعلام عن المصروفات أو إعادة طباعة إيصال.', 'For fee enquiries or receipt reprints.', 'الخزينة — مبنى الخدمات — شباك ٢', 'Treasury — Services Building — Window 2', array['جهز بطاقتك الجامعية', 'قدم طلبك لموظف الخزينة', 'راجع بيانات الإيصال قبل المغادرة'], array['Bring your university card', 'Submit your request at the treasury', 'Check the receipt before leaving'], now()),
('30000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000001', 'التظلم على الدرجات', 'Grade appeals', 'لطلب مراجعة درجة مادة خلال الفترة المحددة.', 'To request a grade review during the allowed window.', 'الكنترول — الدور الثاني — مكتب ٢٠٤', 'Examination Office — Second floor — Room 204', array['تأكد أن موعد التظلم ما زال متاحًا', 'املأ نموذج التظلم', 'سلم النموذج واحتفظ بما يفيد الاستلام'], array['Confirm the appeal window is open', 'Complete the appeal form', 'Submit it and keep proof of submission'], now()),
('30000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001', 'تعديل الجدول الدراسي', 'Timetable changes', 'للتعارضات أو الأخطاء الواضحة في الجدول.', 'For timetable clashes or clear schedule errors.', 'الجدول الدراسي — شؤون الطلاب — مكتب ١٠٥', 'Timetable Desk — Student Affairs — Room 105', array['التقط صورة للتعارض بدون بيانات شخصية', 'حدد المادتين والمجموعة', 'قدم الطلب لمكتب الجدول'], array['Capture the clash without personal data', 'Identify both courses and your group', 'Submit the request to the timetable desk'], now()),
('30000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000001', 'استعارة الكتب', 'Library borrowing', 'لتفعيل الاستعارة أو تجديد كتاب.', 'To activate borrowing or renew a book.', 'المكتبة المركزية — مكتب الاستعارة', 'Central Library — Borrowing Desk', array['جهز بطاقتك الجامعية', 'اذهب ببيانات الكتاب لمكتب الاستعارة', 'راجع تاريخ الإعادة'], array['Bring your university card', 'Take the book details to the desk', 'Check the return date'], now()),
('30000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000001', 'الدعم التقني للحساب الجامعي', 'University account IT support', 'للمشاكل التقنية في الحساب أو المنصة.', 'For university account or platform issues.', 'مركز تقنية المعلومات — الدور الأرضي', 'IT Centre — Ground floor', array['جرب من متصفح آخر أولًا', 'جهز رقمك الجامعي دون كلمة المرور', 'قدم وصف الخطأ لفريق الدعم'], array['Try another browser first', 'Bring your student ID, never your password', 'Describe the error to IT support'], now()),
('30000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000001', 'الإرشاد الأكاديمي', 'Academic advising', 'لاختيار المواد أو مناقشة الخطة الدراسية.', 'For course selection or study plan questions.', 'مكتب الإرشاد الأكاديمي — الدور الثاني', 'Academic Advising — Second floor', array['راجع خطتك الدراسية', 'جهز قائمة المواد المتبقية', 'احجز موعدًا مع المرشد الأكاديمي'], array['Review your study plan', 'List your remaining courses', 'Book an advising appointment'], now()),
('30000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000001', 'الرعاية الطبية العاجلة', 'Urgent medical care', 'للحالات الطبية العاجلة داخل الحرم الجامعي.', 'For urgent medical situations on campus.', 'الوحدة الطبية — مبنى الخدمات', 'Medical Unit — Services Building', array['اتجه للوحدة الطبية فورًا', 'اطلب من أقرب مسؤول المساعدة', 'لا تنتظر رد المندوب في الحالة العاجلة'], array['Go to the medical unit immediately', 'Ask the nearest staff member for help', 'Do not wait for a representative in an emergency'], now());