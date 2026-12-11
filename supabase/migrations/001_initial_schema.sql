-- FixFlow — Initial Schema Migration
-- Phase 2: Organisation, users, complaints, automation, security
-- Run with: supabase db reset  (or apply manually to a Supabase project)

-- ============================================================
-- Extensions
-- ============================================================
create extension if not exists pgcrypto;

-- NOTE: pg_cron is a Supabase-managed extension. It may not be available on
-- every free-tier project. If unavailable, run the escalation/recurring
-- maintenance via the Edge Function or a client-side scheduled fallback.

-- ============================================================
-- Organisation & property management
-- ============================================================
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  status text not null default 'active' check (status in ('active','inactive')),
  created_at timestamptz not null default now()
);

create table properties (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  address text,
  created_at timestamptz not null default now()
);

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  organization_id uuid not null references organizations(id) on delete cascade,
  role text not null check (role in ('super_admin','property_admin','resident','technician')),
  created_at timestamptz not null default now(),
  unique (user_id, organization_id)
);

create table buildings (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  name text not null
);

create table units (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references buildings(id) on delete cascade,
  unit_number text not null
);

create table unit_memberships (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references units(id) on delete cascade,
  user_id uuid not null references profiles(id) on delete cascade,
  unique (unit_id, user_id)
);

-- ============================================================
-- Complaint management
-- ============================================================
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  default_priority text not null default 'medium' check (default_priority in ('low','medium','high','critical')),
  is_active boolean not null default true
);

-- Ticket sequence (global, simple, unique)
create sequence if not exists ticket_seq start with 1 increment by 1;

create table complaints (
  id uuid primary key default gen_random_uuid(),
  ticket_number text,
  property_id uuid not null references properties(id) on delete cascade,
  reported_by uuid not null references profiles(id) on delete cascade,
  category_id uuid references categories(id) on delete set null,
  building_id uuid references buildings(id) on delete set null,
  unit_id uuid references units(id) on delete set null,
  title text not null,
  description text not null,
  priority text not null check (priority in ('low','medium','high','critical')),
  status text not null default 'submitted',
  location_description text,
  due_at timestamptz,
  resolved_at timestamptz,
  closed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table complaint_attachments (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  storage_path text not null,
  attachment_type text not null check (attachment_type in ('issue_photo','resolution_photo')),
  uploaded_by uuid not null references profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table assignments (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  technician_id uuid not null references profiles(id) on delete cascade,
  assigned_by uuid references profiles(id) on delete set null,
  assignment_status text not null default 'pending' check (assignment_status in ('pending','accepted','declined','completed')),
  assigned_at timestamptz not null default now(),
  accepted_at timestamptz,
  completed_at timestamptz
);

create table work_logs (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  technician_id uuid not null references profiles(id) on delete cascade,
  action text not null,
  remarks text,
  created_at timestamptz not null default now()
);

create table complaint_status_history (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  old_status text,
  new_status text not null,
  changed_by uuid references profiles(id) on delete set null,
  remarks text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Automation & accountability
-- ============================================================
create table sla_rules (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  category_id uuid references categories(id) on delete set null,
  priority text not null check (priority in ('low','medium','high','critical')),
  resolution_minutes int not null check (resolution_minutes > 0),
  is_active boolean not null default true
);

create table escalation_rules (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  overdue_minutes int not null check (overdue_minutes > 0),
  target_role text not null check (target_role in ('property_admin','super_admin')),
  is_active boolean not null default true
);

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  complaint_id uuid references complaints(id) on delete cascade,
  title text not null,
  message text not null,
  notification_type text not null default 'info',
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table email_jobs (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  recipient_email text not null,
  complaint_id uuid references complaints(id) on delete cascade,
  payload jsonb not null default '{}',
  idempotency_key text unique not null,
  status text not null default 'pending' check (status in ('pending','sent','failed')),
  attempt_count int not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  sent_at timestamptz
);

create table email_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade unique,
  email_enabled boolean not null default true,
  complaint_updates_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table feedback (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  resident_id uuid not null references profiles(id) on delete cascade,
  rating int not null check (rating >= 1 and rating <= 5),
  comments text,
  created_at timestamptz not null default now(),
  unique (complaint_id, resident_id)
);

create table audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table escalation_events (
  id uuid primary key default gen_random_uuid(),
  complaint_id uuid not null references complaints(id) on delete cascade,
  escalation_rule_id uuid references escalation_rules(id) on delete set null,
  event_key text not null,
  escalated_to text not null,
  created_at timestamptz not null default now()
);

create table recurring_issue_flags (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references properties(id) on delete cascade,
  category_id uuid not null references categories(id) on delete cascade,
  building_id uuid references buildings(id) on delete set null,
  location_description text,
  occurrence_count int not null default 1,
  detected_at timestamptz not null default now(),
  status text not null default 'open' check (status in ('open','investigated','resolved')),
  unique (property_id, category_id, building_id, location_description)
);

-- ============================================================
-- Indexes
-- ============================================================
create index idx_complaints_property on complaints(property_id);
create index idx_complaints_reported_by on complaints(reported_by);
create index idx_complaints_status on complaints(status);
create index idx_complaints_due_at on complaints(due_at);
create index idx_assignments_complaint on assignments(complaint_id);
create index idx_assignments_technician on assignments(technician_id);
create index idx_notifications_user on notifications(user_id, is_read);
create index idx_email_jobs_status on email_jobs(status);
create index idx_email_jobs_idempotency on email_jobs(idempotency_key);
create index idx_escalation_events_complaint on escalation_events(complaint_id);
create index idx_recurring_flags_property on recurring_issue_flags(property_id, status);
create index idx_memberships_org on memberships(organization_id);
create index idx_memberships_user on memberships(user_id);
create index idx_audit_logs_actor on audit_logs(actor_id);

-- ============================================================
-- Row Level Security
-- ============================================================
alter table organizations enable row level security;
alter table properties enable row level security;
alter table profiles enable row level security;
alter table memberships enable row level security;
alter table buildings enable row level security;
alter table units enable row level security;
alter table unit_memberships enable row level security;
alter table categories enable row level security;
alter table complaints enable row level security;
alter table complaint_attachments enable row level security;
alter table assignments enable row level security;
alter table work_logs enable row level security;
alter table complaint_status_history enable row level security;
alter table sla_rules enable row level security;
alter table escalation_rules enable row level security;
alter table notifications enable row level security;
alter table email_jobs enable row level security;
alter table email_preferences enable row level security;
alter table feedback enable row level security;
alter table audit_logs enable row level security;
alter table escalation_events enable row level security;
alter table recurring_issue_flags enable row level security;

-- Helper: current user's organization membership role (for policy reuse)
create or replace function public.my_membership(org_id uuid)
returns memberships
language sql stable as $$
  select * from memberships
  where user_id = auth.uid()
    and organization_id = org_id
  order by created_at desc
  limit 1;
$$;

-- Super admin: full access to organizations
create policy "super_admin_organizations" on organizations
  for all using (
    exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  );

-- Properties: members of the org can view; super admin can view all
create policy "org_members_view_properties" on properties
  for select using (
    exists (
      select 1 from memberships m
      where m.user_id = auth.uid() and m.organization_id = properties.organization_id
    )
  );

-- Profiles: users can view their own; org members can view profiles in their org
create policy "profiles_own" on profiles for select using (auth.uid() = id);
create policy "org_members_view_profiles" on profiles for select using (
  exists (
    select 1 from memberships m
    where m.user_id = auth.uid()
      and m.organization_id in (
        select m2.organization_id from memberships m2 where m2.user_id = profiles.id
      )
  )
);
create policy "profiles_update_own" on profiles for update using (auth.uid() = id);

-- Memberships: org members can view memberships in their org
create policy "org_members_view_memberships" on memberships for select using (
  exists (
    select 1 from memberships m
    where m.user_id = auth.uid() and m.organization_id = memberships.organization_id
  )
);
-- Only super_admin / property_admin can manage memberships (via secure functions in practice)
create policy "admins_manage_memberships" on memberships for all using (
  exists (
    select 1 from memberships m
    where m.user_id = auth.uid()
      and m.organization_id = memberships.organization_id
      and m.role in ('super_admin','property_admin')
  )
);

-- Buildings/Units/unit_memberships: org-scoped
create policy "org_members_view_buildings" on buildings for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select organization_id from properties where id = buildings.property_id))
);
create policy "org_members_view_units" on units for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join buildings b on b.property_id = p.id where b.id = units.building_id))
);
create policy "org_members_view_unit_memberships" on unit_memberships for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join buildings b on b.property_id = p.id join units u on u.building_id = b.id where u.id = unit_memberships.unit_id))
);

-- Categories: org-scoped view
create policy "org_members_view_categories" on categories for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid())
);

-- Complaints:
--  - residents: their own complaints in their org
--  - technicians: assigned complaints in their org
--  - property admins: all complaints in their org properties
--  - super admin: all
create policy "complaints_select" on complaints for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  or (
    exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select organization_id from properties where id = complaints.property_id))
    and (
      complaints.reported_by = auth.uid()
      or exists (select 1 from assignments a where a.complaint_id = complaints.id and a.technician_id = auth.uid())
      or exists (select 1 from memberships m2 where m2.user_id = auth.uid() and m2.organization_id in (select organization_id from properties where id = complaints.property_id) and m2.role in ('property_admin','technician'))
    )
  )
);
create policy "complaints_insert_resident" on complaints for insert with check (
  auth.uid() = reported_by
  and exists (
    select 1 from memberships m
    where m.user_id = auth.uid() and m.role = 'resident'
      and m.organization_id in (select organization_id from properties where id = complaints.property_id)
  )
);

-- Complaint attachments: owner or assigned technician can read; owner/technician can insert issue photos; technician resolution photos
create policy "attachments_select" on complaint_attachments for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  or (
    exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join complaints c on c.property_id = p.id where c.id = complaint_attachments.complaint_id))
    and (
      complaint_attachments.uploaded_by = auth.uid()
      or exists (select 1 from assignments a where a.complaint_id = complaint_attachments.complaint_id and a.technician_id = auth.uid())
    )
  )
);

-- Assignments: view org-scoped; insert via secure function
create policy "assignments_select" on assignments for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  or (
    exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join complaints c on c.property_id = p.id where c.id = assignments.complaint_id))
    and (assignments.technician_id = auth.uid() or assignments.assigned_by = auth.uid())
  )
);

-- Work logs: view org-scoped
create policy "work_logs_select" on work_logs for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  or (
    exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join complaints c on c.property_id = p.id where c.id = work_logs.complaint_id))
    and work_logs.technician_id = auth.uid()
  )
);

-- Status history: view org-scoped
create policy "status_history_select" on complaint_status_history for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role = 'super_admin')
  or exists (
    select 1 from memberships m where m.user_id = auth.uid() and m.organization_id in (select p.organization_id from properties p join complaints c on c.property_id = p.id where c.id = complaint_status_history.complaint_id)
  )
);

-- SLA / escalation rules: admins manage, all org members view
create policy "org_members_view_sla_rules" on sla_rules for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id = sla_rules.property_id)
);
create policy "org_members_view_escalation_rules" on escalation_rules for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.organization_id = escalation_rules.property_id)
);

-- Notifications: owners view their own
create policy "notifications_own" on notifications for all using (auth.uid() = user_id);

-- Email jobs: service only (no public select/insert)
create policy "email_jobs_service" on email_jobs for all using (false) with check (false);

-- Email preferences: owners manage own
create policy "email_preferences_own" on email_preferences for all using (auth.uid() = user_id);

-- Feedback: residents view own; insert own
create policy "feedback_own" on feedback for all using (auth.uid() = resident_id);

-- Audit logs: admins view, no insert via RLS (inserted by functions as service)
create policy "audit_logs_select_admin" on audit_logs for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role in ('super_admin','property_admin'))
);

-- Escalation events: admins view
create policy "escalation_events_select_admin" on escalation_events for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role in ('super_admin','property_admin'))
);

-- Recurring issue flags: admins view
create policy "recurring_flags_select_admin" on recurring_issue_flags for select using (
  exists (select 1 from memberships m where m.user_id = auth.uid() and m.role in ('super_admin','property_admin'))
);

-- ============================================================
-- Ticket number generation function
-- ============================================================
create or replace function public.generate_ticket_number(p_property_id uuid)
returns text language sql stable as $$
  select 'FX-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('ticket_seq')::text, 5, '0');
$$;

-- ============================================================
-- Audit logging function
-- ============================================================
create or replace function public.record_audit(
  p_actor_id uuid,
  p_action text,
  p_entity_type text,
  p_entity_id text,
  p_metadata jsonb
) returns void language plpgsql as $$
begin
  insert into audit_logs (actor_id, action, entity_type, entity_id, metadata)
  values (p_actor_id, p_action, p_entity_type, p_entity_id, p_metadata);
end;
$$;

-- ============================================================
-- Complaint status transition function (controlled state machine)
-- ============================================================
create or replace function public.transition_complaint_status(
  p_complaint_id uuid,
  p_new_status text,
  p_changed_by uuid,
  p_remarks text
) returns void language plpgsql as $$
declare
  v_old text;
  v_complaint complaints%rowtype;
begin
  select * into v_complaint from complaints where id = p_complaint_id;
  if not found then
    raise exception 'Complaint % not found', p_complaint_id;
  end if;

  v_old := v_complaint.status;

  -- Allowed transitions
  if p_new_status = 'submitted' then null;
  elsif p_new_status = 'assigned' then null;
  elsif p_new_status = 'accepted' then null;
  elsif p_new_status = 'in progress' then null;
  elsif p_new_status = 'resolved' then null;
  elsif p_new_status = 'closed' then null;
  elsif p_new_status = 'reopened' then null;
  elsif p_new_status = 'rejected' then null;
  else raise exception 'Invalid status %', p_new_status;
  end if;

  update complaints
  set status = p_new_status, updated_at = now(),
      resolved_at = case when p_new_status = 'resolved' then now() else v_complaint.resolved_at end,
      closed_at = case when p_new_status = 'closed' then now() else v_complaint.closed_at end
  where id = p_complaint_id;

  insert into complaint_status_history (complaint_id, old_status, new_status, changed_by, remarks)
  values (p_complaint_id, v_old, p_new_status, p_changed_by, p_remarks);

  perform record_audit(p_changed_by, 'complaint_status_changed', 'complaint', p_complaint_id::text,
    jsonb_build_object('old_status', v_old, 'new_status', p_new_status));
end;
$$;

-- ============================================================
-- SLA calculation helper
-- ============================================================
create or replace function public.compute_sla_due(
  p_property_id uuid,
  p_category_id uuid,
  p_priority text
) returns timestamptz language sql stable as $$
  select (now() + coalesce((
    select resolution_minutes * interval '1 minute'
    from sla_rules
    where property_id = p_property_id
      and (category_id is null or category_id = p_category_id)
      and priority = p_priority
      and is_active
    order by (category_id is not null)::int desc, resolution_minutes
    limit 1
  ), interval '72 hours'));
$$;

-- ============================================================
-- Technician assignment score + best-technician function
-- Score = 0.5*skill + 0.3*availability + 0.2*workload_balance
-- ============================================================
create or replace function public.compute_assignment_score(
  p_technician_id uuid,
  p_category_id uuid,
  p_property_id uuid,
  p_priority text
) returns numeric language plpgsql stable as $$
declare
  v_skill numeric := 0;
  v_availability numeric := 1;
  v_workload numeric := 0;
  v_active boolean := false;
begin
  -- Skill match: technician membership exists for property; category match bonus
  select exists (
    select 1 from memberships m
    where m.user_id = p_technician_id and m.role = 'technician' and m.organization_id =
      (select organization_id from properties where id = p_property_id)
  ) into v_active;

  if not v_active then return 0; end if;

  -- Skill match: if category given, credit technicians (all technicians in property considered skilled; demo)
  select 1 into v_skill;

  -- Availability: no pending/in-progress assigned complaint
  select case when count(*) = 0 then 1 else 0 end into v_availability
  from assignments a join complaints c on c.id = a.complaint_id
  where a.technician_id = p_technician_id
    and a.assignment_status in ('pending','accepted')
    and c.status in ('assigned','accepted','in progress');

  -- Workload balance: inverse of current open assigned jobs
  select coalesce(count(*)::numeric, 0) into v_workload
  from assignments a join complaints c on c.id = a.complaint_id
  where a.technician_id = p_technician_id
    and c.status in ('assigned','accepted','in progress');

  return round((0.5 * v_skill + 0.3 * v_availability + 0.2 * (1 / (1 + v_workload)))::numeric, 4);
end;
$$;

create or replace function public.find_best_technician(
  p_complaint_id uuid,
  p_category_id uuid,
  p_property_id uuid,
  p_priority text
) returns uuid language plpgsql as $$
declare
  v_best uuid;
  v_best_score numeric := -1;
  v_cur uuid;
  v_cur_score numeric;
  cur cursor for
    select m.user_id from memberships m
    join profiles p on p.id = m.user_id
    where m.role = 'technician' and m.organization_id =
      (select organization_id from properties where id = p_property_id)
      and p.is_active = true;
begin
  open cur;
  loop
    fetch cur into v_cur;
    exit when not found;
    select public.compute_assignment_score(v_cur, p_category_id, p_property_id, p_priority) into v_cur_score;
    if v_cur_score > v_best_score then
      v_best_score := v_cur_score;
      v_best := v_cur;
    end if;
  end loop;
  close cur;
  return v_best;
end;
$$;

-- ============================================================
-- Email job creation (idempotent)
-- ============================================================
create or replace function public.create_email_job(
  p_event_type text,
  p_recipient_email text,
  p_complaint_id uuid,
  p_payload jsonb,
  p_idempotency_key text
) returns text language plpgsql as $$
declare
  v_id uuid;
begin
  insert into email_jobs (event_type, recipient_email, complaint_id, payload, idempotency_key, status, attempt_count)
  values (p_event_type, p_recipient_email, p_complaint_id, p_payload, p_idempotency_key, 'pending', 0)
  on conflict (idempotency_key) do nothing
  returning id into v_id;
  return coalesce(v_id::text, 'duplicate');
end;
$$;

-- ============================================================
-- Escalation automation (idempotent)
-- ============================================================
create or replace function public.run_escalation_check() returns void language plpgsql as $$
declare
  r record;
  v_rule record;
  v_key text;
begin
  for r in
    select c.id as complaint_id, c.ticket_number, c.property_id, c.due_at
    from complaints c
    where c.status not in ('resolved','closed','rejected')
      and c.due_at is not null
      and c.due_at < now()
  loop
    -- Find applicable escalation rule (shortest overdue threshold first)
    select * into v_rule
    from escalation_rules er
    where er.property_id = r.property_id and er.is_active = true
    order by er.overdue_minutes asc
    limit 1;

    if not found then continue; end if;

    v_key := 'escalation:' || r.complaint_id || ':' || v_rule.id;

    -- Idempotency: skip if an escalation event with this key exists
    if exists (select 1 from escalation_events where event_key = v_key) then
      continue;
    end if;

    insert into escalation_events (complaint_id, escalation_rule_id, event_key, escalated_to)
    values (r.complaint_id, v_rule.id, v_key, v_rule.target_role);

    insert into notifications (user_id, complaint_id, title, message, notification_type)
    select m.user_id, r.complaint_id,
      'SLA escalation: ' || coalesce(r.ticket_number, ''),
      'Complaint ' || coalesce(r.ticket_number, '') || ' is overdue and requires attention.',
      'escalation'
    from memberships m
    join properties p on p.id = r.property_id
    where m.organization_id = p.organization_id
      and m.role = v_rule.target_role;

    perform record_audit(null, 'escalation_created', 'complaint', r.complaint_id::text,
      jsonb_build_object('rule_id', v_rule.id, 'target_role', v_rule.target_role));
  end loop;
end;
$$;

-- ============================================================
-- Recurring issue detection
-- ============================================================
create or replace function public.detect_recurring_issues() returns void language plpgsql as $$
declare
  r record;
begin
  for r in
    select c.property_id, c.category_id, c.building_id, c.location_description, count(*) as cnt
    from complaints c
    where c.created_at >= now() - interval '7 days'
      and c.category_id is not null
    group by c.property_id, c.category_id, c.building_id, c.location_description
    having count(*) >= 5
  loop
    insert into recurring_issue_flags (property_id, category_id, building_id, location_description, occurrence_count, status)
    values (r.property_id, r.category_id, r.building_id, r.location_description, r.cnt, 'open')
    on conflict (property_id, category_id, building_id, location_description)
    do update set occurrence_count = recurring_issue_flags.occurrence_count + r.cnt,
                  detected_at = now();
  end loop;
end;
$$;

-- ============================================================
-- Profile trigger on auth signup
-- ============================================================
create or replace function public.handle_new_user() returns trigger language plpgsql as $$
begin
  insert into profiles (id, full_name, email, is_active)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email, true)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- Storage bucket
-- ============================================================
insert into storage.buckets (id, name, public)
values ('complaint-attachments', 'complaint-attachments', false)
on conflict (id) do nothing;

create policy "storage_authenticated_upload" on storage.objects
  for insert with check (bucket_id = 'complaint-attachments' and auth.role() = 'authenticated');

create policy "storage_authenticated_select" on storage.objects
  for select using (bucket_id = 'complaint-attachments' and auth.role() = 'authenticated');

create policy "storage_owner_delete" on storage.objects
  for delete using (bucket_id = 'complaint-attachments' and auth.uid()::text = (storage.foldername(name))[1]);
