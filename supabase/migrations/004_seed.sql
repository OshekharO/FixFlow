-- FixFlow — Seed Data
-- Run AFTER supabase/migrations/001_initial_schema.sql
-- NOTE: profiles.id references auth.users(id). Before running this seed, create
-- the demo auth users via Supabase Auth (dashboard or API) with the emails below
-- and replace the example UUIDs with the actual auth.users ids, OR create the
-- auth users with these exact ids using the service-role admin API.
-- All credentials below are DEVELOPMENT-ONLY. Never use in production.

-- ---------------------------------------------------------------------------
-- 1. Organisation & property
-- ---------------------------------------------------------------------------
insert into organizations (id, name, slug, status)
values ('aaaaaaaa-1111-1111-1111-111111111101', 'GreenView Property Management', 'greenview-residency', 'active')
on conflict do nothing;

insert into properties (id, organization_id, name, address)
values ('bbbbbbbb-2222-2222-2222-222222222201', 'aaaaaaaa-1111-1111-1111-111111111101',
        'GreenView Residency', '124 MG Road, Bengaluru, Karnataka 560001, India')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 2. Buildings & units
-- ---------------------------------------------------------------------------
insert into buildings (id, property_id, name) values
  ('cccccccc-3333-3333-3333-333333333301', 'bbbbbbbb-2222-2222-2222-222222222201', 'Tower A'),
  ('cccccccc-3333-3333-3333-333333333302', 'bbbbbbbb-2222-2222-2222-222222222201', 'Tower B'),
  ('cccccccc-3333-3333-3333-333333333303', 'bbbbbbbb-2222-2222-2222-222222222201', 'Tower C')
on conflict do nothing;

insert into units (id, building_id, unit_number) values
  ('dddddddd-4444-4444-4444-444444444401', 'cccccccc-3333-3333-3333-333333333301', '301'),
  ('dddddddd-4444-4444-4444-444444444402', 'cccccccc-3333-3333-3333-333333333301', '302'),
  ('dddddddd-4444-4444-4444-444444444403', 'cccccccc-3333-3333-3333-333333333302', '405'),
  ('dddddddd-4444-4444-4444-444444444404', 'cccccccc-3333-3333-3333-333333333302', '406'),
  ('dddddddd-4444-4444-4444-444444444405', 'cccccccc-3333-3333-3333-333333333303', '501'),
  ('dddddddd-4444-4444-4444-444444444406', 'cccccccc-3333-3333-3333-333333333303', '502')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 3. Categories
-- ---------------------------------------------------------------------------
insert into categories (id, name, description, default_priority) values
  ('eeeeeeee-5555-5555-5555-555555555501', 'Plumbing', 'Water leakage, taps, pipes, geysers', 'high'),
  ('eeeeeeee-5555-5555-5555-555555555502', 'Electrical', 'Power, lights, switches, MCB', 'high'),
  ('eeeeeeee-5555-5555-5555-555555555503', 'Lift/Elevator', 'Lift not working, door issues', 'critical'),
  ('eeeeeeee-5555-5555-5555-555555555504', 'Cleaning', 'Common area cleaning, garbage', 'low'),
  ('eeeeeeee-5555-5555-5555-555555555505', 'Security', 'Gate, CCTV, security personnel', 'medium'),
  ('eeeeeeee-5555-5555-5555-555555555506', 'Carpentry', 'Doors, windows, furniture', 'medium'),
  ('eeeeeeee-5555-5555-5555-555555555507', 'Other', 'Miscellaneous maintenance', 'low')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 4. SLA rules (demonstration defaults)
-- ---------------------------------------------------------------------------
insert into sla_rules (id, property_id, priority, resolution_minutes) values
  ('ffffffff-6666-6666-6666-666666666601', 'bbbbbbbb-2222-2222-2222-222222222201', 'low', 72 * 60),
  ('ffffffff-6666-6666-6666-666666666602', 'bbbbbbbb-2222-2222-2222-222222222201', 'medium', 48 * 60),
  ('ffffffff-6666-6666-6666-666666666603', 'bbbbbbbb-2222-2222-2222-222222222201', 'high', 24 * 60),
  ('ffffffff-6666-6666-6666-666666666604', 'bbbbbbbb-2222-2222-2222-222222222201', 'critical', 4 * 60)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 5. Escalation rules
-- ---------------------------------------------------------------------------
insert into escalation_rules (id, property_id, overdue_minutes, target_role) values
  ('11111111-7777-7777-7777-777777777701', 'bbbbbbbb-2222-2222-2222-222222222201', 60, 'property_admin')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 6. Profiles & memberships (demo accounts — DEVELOPMENT ONLY)
-- ---------------------------------------------------------------------------
-- Create auth users with these emails first, then set their ids here:
--   superadmin@fixflow.in      -> super_admin (platform)
--   admin@greenview.in         -> property_admin
--   resident1@greenview.in     -> resident
--   resident2@greenview.in     -> resident
--   technician1@greenview.in   -> technician
--   technician2@greenview.in   -> technician
insert into profiles (id, full_name, email, phone, is_active) values
  ('30996bfe-5072-4d7e-8ecf-55e9b1f388c3', 'Super Admin', 'superadmin@fixflow.in', '+91-9876500001', true),
  ('fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'Arjun Nair (Property Admin)', 'admin@greenview.in', '+91-9876500002', true),
  ('9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'Priya Sharma (Resident)', 'resident1@greenview.in', '+91-9876500003', true),
  ('2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', 'Rohit Verma (Resident)', 'resident2@greenview.in', '+91-9876500004', true),
  ('40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'Suresh Kumar (Technician - Plumbing/Electrical)', 'technician1@greenview.in', '+91-9876500005', true),
  ('9a6352cb-75b1-4cf1-a880-5751f88914a7', 'Amit Singh (Technician - Lift/Carpentry)', 'technician2@greenview.in', '+91-9876500006', true)
on conflict do nothing;

insert into memberships (id, user_id, organization_id, role) values
  ('55555555-8888-8888-8888-888888888801', '30996bfe-5072-4d7e-8ecf-55e9b1f388c3', 'aaaaaaaa-1111-1111-1111-111111111101', 'super_admin'),
  ('55555555-8888-8888-8888-888888888802', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'aaaaaaaa-1111-1111-1111-111111111101', 'property_admin'),
  ('55555555-8888-8888-8888-888888888803', '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'aaaaaaaa-1111-1111-1111-111111111101', 'resident'),
  ('55555555-8888-8888-8888-888888888804', '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', 'aaaaaaaa-1111-1111-1111-111111111101', 'resident'),
  ('55555555-8888-8888-8888-888888888805', '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'aaaaaaaa-1111-1111-1111-111111111101', 'technician'),
  ('55555555-8888-8888-8888-888888888806', '9a6352cb-75b1-4cf1-a880-5751f88914a7', 'aaaaaaaa-1111-1111-1111-111111111101', 'technician')
on conflict do nothing;

-- unit memberships for residents
insert into unit_memberships (id, unit_id, user_id) values
  ('66666666-9999-9999-9999-999999999901', 'dddddddd-4444-4444-4444-444444444401', '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4'),
  ('66666666-9999-9999-9999-999999999902', 'dddddddd-4444-4444-4444-444444444403', '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 7. Email preferences
-- ---------------------------------------------------------------------------
insert into email_preferences (id, user_id, email_enabled, complaint_updates_enabled) values
  ('77777777-0000-0000-0000-000000000001', '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', true, true),
  ('77777777-0000-0000-0000-000000000002', '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', true, true),
  ('77777777-0000-0000-0000-000000000003', '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', true, true),
  ('77777777-0000-0000-0000-000000000004', '9a6352cb-75b1-4cf1-a880-5751f88914a7', true, true)
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 8. Sample complaints (various states)
-- ---------------------------------------------------------------------------
-- Ticket numbers generated manually for demo; normally via generate_ticket_number()
insert into complaints (id, ticket_number, property_id, reported_by, category_id, building_id, unit_id,
                        title, description, priority, status, location_description, due_at, created_at) values
  ('88888888-1111-1111-1111-111111111101', 'FX-2026-00001', 'bbbbbbbb-2222-2222-2222-222222222201',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'eeeeeeee-5555-5555-5555-555555555501',
   'cccccccc-3333-3333-3333-333333333301', 'dddddddd-4444-4444-4444-444444444401',
   'Leaking kitchen tap', 'Kitchen tap in flat 301 is leaking continuously, wasting water.', 'high',
   'resolved', '3rd floor, Tower A, flat 301 kitchen',
   now() - interval '2 days', now() - interval '3 days'),

  ('88888888-1111-1111-1111-111111111102', 'FX-2026-00002', 'bbbbbbbb-2222-2222-2222-222222222201',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'eeeeeeee-5555-5555-5555-555555555503',
   'cccccccc-3333-3333-3333-333333333301', null,
   'Lift not responding in Tower A', 'Lift in Tower A is not responding to calls between 2nd and 4th floor.', 'critical',
   'in progress', 'Tower A lift lobby',
   now() - interval '3 hours', now() - interval '5 hours'),

  ('88888888-1111-1111-1111-111111111103', 'FX-2026-00003', 'bbbbbbbb-2222-2222-2222-222222222201',
   '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', 'eeeeeeee-5555-5555-5555-555555555502',
   'cccccccc-3333-3333-3333-333333333302', 'dddddddd-4444-4444-4444-444444444403',
   'Corridor light flickering', 'Lights on 4th floor corridor of Tower B keep flickering.', 'medium',
   'assigned', 'Tower B, 4th floor corridor',
   now() - interval '10 hours', now() - interval '12 hours'),

  ('88888888-1111-1111-1111-111111111104', 'FX-2026-00004', 'bbbbbbbb-2222-2222-2222-222222222201',
   '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', 'eeeeeeee-5555-5555-5555-555555555504',
   'cccccccc-3333-3333-3333-333333333303', 'dddddddd-4444-4444-4444-444444444405',
   'Garbage not cleared', 'Garbage in Tower C lobby not cleared for two days.', 'low',
   'submitted', 'Tower C, ground floor lobby',
   now() + interval '2 days', now() - interval '1 hour'),

  ('88888888-1111-1111-1111-111111111105', 'FX-2026-00005', 'bbbbbbbb-2222-2222-2222-222222222201',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'eeeeeeee-5555-5555-5555-555555555501',
   'cccccccc-3333-3333-3333-333333333301', 'dddddddd-4444-4444-4444-444444444401',
   'Geyser not heating', 'Geyser in flat 301 not producing hot water.', 'high',
   'closed', '3rd floor, Tower A, flat 301 bathroom',
   now() - interval '1 day', now() - interval '2 days'),

  ('88888888-1111-1111-1111-111111111106', 'FX-2026-00006', 'bbbbbbbb-2222-2222-2222-222222222201',
   '2c8e0c16-eaf5-4567-ab0e-67d7589f4c45', 'eeeeeeee-5555-5555-5555-555555555505',
   'cccccccc-3333-3333-3333-333333333301', null,
   'Gate lock broken', 'Main gate lock of Tower A is broken and not latching.', 'medium',
   'rejected', 'Tower A main gate',
   now() - interval '6 hours', now() - interval '8 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 9. Assignments
-- ---------------------------------------------------------------------------
insert into assignments (id, complaint_id, technician_id, assigned_by, assignment_status, assigned_at, accepted_at) values
  ('99999999-1111-1111-1111-111111111101', '88888888-1111-1111-1111-111111111102',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'accepted',
   now() - interval '4 hours', now() - interval '3 hours'),

  ('99999999-1111-1111-1111-111111111102', '88888888-1111-1111-1111-111111111103',
   '9a6352cb-75b1-4cf1-a880-5751f88914a7', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'pending',
   now() - interval '11 hours', null),

  ('99999999-1111-1111-1111-111111111103', '88888888-1111-1111-1111-111111111105',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'completed',
   now() - interval '25 hours', now() - interval '24 hours'),

  ('99999999-1111-1111-1111-111111111104', '88888888-1111-1111-1111-111111111101',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'completed',
   now() - interval '48 hours', now() - interval '47 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 10. Work logs
-- ---------------------------------------------------------------------------
insert into work_logs (id, complaint_id, technician_id, action, remarks, created_at) values
  ('aaaaaaaa-2222-2222-2222-222222222201', '88888888-1111-1111-1111-111111111102',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'started', 'Diagnosed lift controller fault; awaiting spare part.', now() - interval '3 hours'),
  ('aaaaaaaa-2222-2222-2222-222222222202', '88888888-1111-1111-1111-111111111105',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'resolved', 'Replaced geyser heating element; tested hot water flow.', now() - interval '20 hours'),
  ('aaaaaaaa-2222-2222-2222-222222222203', '88888888-1111-1111-1111-111111111101',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'resolved', 'Replaced tap washer; no leakage observed.', now() - interval '45 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 11. Status history
-- ---------------------------------------------------------------------------
insert into complaint_status_history (id, complaint_id, old_status, new_status, changed_by, remarks, created_at) values
  ('bbbbbbbb-2222-2222-2222-222222222201', '88888888-1111-1111-1111-111111111101', null, 'submitted',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'Resident reported leaking tap', now() - interval '3 days'),
  ('bbbbbbbb-2222-2222-2222-222222222202', '88888888-1111-1111-1111-111111111101', 'submitted', 'assigned',
   'fd70d003-dcb4-4dc8-925e-51d2b3d3a175', 'Assigned to technician Suresh Kumar', now() - interval '2 days 1 hour'),
  ('bbbbbbbb-2222-2222-2222-222222222203', '88888888-1111-1111-1111-111111111101', 'assigned', 'accepted',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'Technician accepted assignment', now() - interval '2 days'),
  ('bbbbbbbb-2222-2222-2222-222222222204', '88888888-1111-1111-1111-111111111101', 'accepted', 'in progress',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'Started repair work', now() - interval '1 day 23 hours'),
  ('bbbbbbbb-2222-2222-2222-222222222205', '88888888-1111-1111-1111-111111111101', 'in progress', 'resolved',
   '40e0b684-c8ad-4db9-b56a-e4e4cb72c416', 'Tap washer replaced; leak stopped', now() - interval '1 day'),
  ('bbbbbbbb-2222-2222-2222-222222222206', '88888888-1111-1111-1111-111111111101', 'resolved', 'closed',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 'Resident confirmed resolution', now() - interval '18 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 12. Feedback
-- ---------------------------------------------------------------------------
insert into feedback (id, complaint_id, resident_id, rating, comments, created_at) values
  ('cccccccc-3333-3333-3333-333333333304', '88888888-1111-1111-1111-111111111101',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 4, 'Tap fixed quickly. Satisfied.', now() - interval '18 hours'),
  ('cccccccc-3333-3333-3333-333333333305', '88888888-1111-1111-1111-111111111105',
   '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4', 5, 'Geyser working well now.', now() - interval '16 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 13. Notifications (sample)
-- ---------------------------------------------------------------------------
insert into notifications (id, user_id, complaint_id, title, message, notification_type, is_read, created_at) values
  ('dddddddd-4444-4444-4444-444444444407', '9d38e0f5-fa65-4943-9798-8f11c5f4a0e4',
   '88888888-1111-1111-1111-111111111102', 'Technician assigned', 'A technician has been assigned to your request FX-2026-00002.', 'assignment', false, now() - interval '4 hours'),
  ('dddddddd-4444-4444-4444-444444444408', 'fd70d003-dcb4-4dc8-925e-51d2b3d3a175',
   '88888888-1111-1111-1111-111111111103', 'New complaint', 'Complaint FX-2026-00003 submitted by a resident.', 'submission', true, now() - interval '12 hours')
on conflict do nothing;

-- ---------------------------------------------------------------------------
-- 14. Recurring issue flags (demo)
-- ---------------------------------------------------------------------------
insert into recurring_issue_flags (id, property_id, category_id, building_id, location_description, occurrence_count, status) values
  ('eeeeeeee-6666-6666-6666-666666666605', 'bbbbbbbb-2222-2222-2222-222222222201',
   'eeeeeeee-5555-5555-5555-555555555501', 'cccccccc-3333-3333-3333-333333333301',
   'Tower A, 3rd floor', 7, 'open'),
  ('eeeeeeee-6666-6666-6666-666666666606', 'bbbbbbbb-2222-2222-2222-222222222201',
   'eeeeeeee-5555-5555-5555-555555555502', 'cccccccc-3333-3333-3333-333333333302',
   'Tower B, lobby', 5, 'investigated')
on conflict do nothing;
