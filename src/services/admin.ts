import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database';

type Profile = Database['public']['Tables']['profiles']['Row'];
type Membership = Database['public']['Tables']['memberships']['Row'];
type Property = Database['public']['Tables']['properties']['Row'];
type Building = Database['public']['Tables']['buildings']['Row'];
type Unit = Database['public']['Tables']['units']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];
type SlaRule = Database['public']['Tables']['sla_rules']['Row'];
type EscalationRule = Database['public']['Tables']['escalation_rules']['Row'];

export async function getProperties() {
  const { data, error } = await supabase.from('properties').select('*').order('name');
  if (error) throw error;
  return data as Property[];
}

export async function getPropertyIdByOrganizationId(orgId: string) {
  const { data, error } = await supabase
    .from('properties')
    .select('id')
    .eq('organization_id', orgId)
    .limit(1);
  if (error) throw error;
  return data?.[0]?.id ?? null;
}

export async function getBuildings(propertyId?: string) {
  let q = supabase.from('buildings').select('*').order('name');
  if (propertyId) q = q.eq('property_id', propertyId);
  const { data, error } = await q;
  if (error) throw error;
  return data as Building[];
}

export async function getUnits(buildingId?: string) {
  let q = supabase.from('units').select('*, buildings(name)').order('unit_number');
  if (buildingId) q = q.eq('building_id', buildingId);
  const { data, error } = await q;
  if (error) throw error;
  return data as (Unit & { buildings: Building })[];
}

export async function getTechnicians(orgId?: string) {
  let q = supabase
    .from('memberships')
    .select(`*, profiles(*)`)
    .eq('role', 'technician');
  if (orgId) q = q.eq('organization_id', orgId);
  const { data, error } = await q;
  if (error) throw error;
  return data as (Membership & { profiles: Profile })[];
}

export async function getResidents(orgId?: string) {
  let q = supabase
    .from('memberships')
    .select(`*, profiles(*)`)
    .eq('role', 'resident');
  if (orgId) q = q.eq('organization_id', orgId);
  const { data, error } = await q;
  if (error) throw error;
  return data as (Membership & { profiles: Profile })[];
}

export async function getCategories() {
  const { data, error } = await supabase.from('categories').select('*').order('name');
  if (error) throw error;
  return data as Category[];
}

export async function getSlaRules(propertyId?: string) {
  let q = supabase.from('sla_rules').select('*, categories(name)').order('priority');
  if (propertyId) q = q.eq('property_id', propertyId);
  const { data, error } = await q;
  if (error) throw error;
  return data as (SlaRule & { categories: Category })[];
}

export async function getEscalationRules(propertyId?: string) {
  let q = supabase.from('escalation_rules').select('*').order('overdue_minutes');
  if (propertyId) q = q.eq('property_id', propertyId);
  const { data, error } = await q;
  if (error) throw error;
  return data as EscalationRule[];
}

export async function getAuditLogs(limit = 50) {
  const { data, error } = await supabase
    .from('audit_logs')
    .select('*, profiles!actor_id(full_name, email)')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data;
}

export async function createProperty(input: { name: string; address?: string; organization_id: string }) {
  const { data, error } = await supabase.from('properties').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function updateProperty(id: string, input: { name?: string; address?: string }) {
  const { data, error } = await supabase.from('properties').update(input).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteProperty(id: string) {
  const { error } = await supabase.from('properties').delete().eq('id', id);
  if (error) throw error;
}

export async function createBuilding(input: { property_id: string; name: string }) {
  const { data, error } = await supabase.from('buildings').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createUnit(input: { building_id: string; unit_number: string }) {
  const { data, error } = await supabase.from('units').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createCategory(input: { name: string; description?: string; default_priority?: string }) {
  const { data, error } = await supabase.from('categories').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createSlaRule(input: { property_id: string; category_id?: string; priority: string; resolution_minutes: number }) {
  const { data, error } = await supabase.from('sla_rules').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createEscalationRule(input: { property_id: string; overdue_minutes: number; target_role: string }) {
  const { data, error } = await supabase.from('escalation_rules').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createTechnician(input: { user_id: string; organization_id: string }) {
  const { data, error } = await supabase.from('memberships').insert({ ...input, role: 'technician' }).select().single();
  if (error) throw error;
  return data;
}

export async function updateMembershipRole(id: string, role: string) {
  const { data, error } = await supabase.from('memberships').update({ role }).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function getAnalytics(propertyId?: string) {
  const { data, error } = await supabase
    .from('complaints')
    .select('status, priority, created_at, due_at, resolved_at, category_id')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getOrganizations() {
  const { data, error } = await supabase.from('organizations').select('*').order('name');
  if (error) throw error;
  return data as any[];
}

export async function getMemberships() {
  const { data, error } = await supabase.from('memberships').select('organization_id, user_id, role');
  if (error) throw error;
  return data as any[];
}

export async function getAllUsers() {
  const { data: profiles, error: pErr } = await supabase.from('profiles').select('*').order('full_name');
  if (pErr) throw pErr;
  const { data: memberships, error: mErr } = await supabase.from('memberships').select('user_id, role');
  if (mErr) throw mErr;
  const roleByUser: Record<string, string> = {};
  for (const m of memberships ?? []) roleByUser[m.user_id] = m.role;
  return (profiles ?? []).map((p) => ({ ...p, role: roleByUser[p.id] ?? 'unknown' }));
}

export async function createOrganization(input: { name: string; slug: string; status?: string }) {
  const { data, error } = await supabase.from('organizations').insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function createResident(input: { user_id: string; organization_id: string }) {
  const { data, error } = await supabase.from('memberships').insert({ ...input, role: 'resident' }).select().single();
  if (error) throw error;
  return data;
}

export async function getEmailPreferences(userId: string) {
  const { data, error } = await supabase.from('email_preferences').select('*').eq('user_id', userId).limit(1);
  if (error) throw error;
  return data?.[0] ?? null;
}

export async function updateEmailPreference(
  userId: string,
  patch: { email_enabled?: boolean; complaint_updates_enabled?: boolean },
) {
  const { data, error } = await supabase.from('email_preferences').update(patch).eq('user_id', userId).select().single();
  if (error) throw error;
  return data;
}

export async function createEmailPreference(input: { user_id: string }) {
  const { data, error } = await supabase.from('email_preferences').insert({
    user_id: input.user_id,
    email_enabled: true,
    complaint_updates_enabled: true,
  }).select().single();
  if (error) throw error;
  return data;
}
