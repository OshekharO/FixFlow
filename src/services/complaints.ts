import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database';

type Complaint = Database['public']['Tables']['complaints']['Row'];
type ComplaintInsert = Database['public']['Tables']['complaints']['Insert'];
type Attachment = Database['public']['Tables']['complaint_attachments']['Row'];
type Assignment = Database['public']['Tables']['assignments']['Row'];
type WorkLog = Database['public']['Tables']['work_logs']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];
type Notification = Database['public']['Tables']['notifications']['Row'];
type Profile = Database['public']['Tables']['profiles']['Row'];

export async function getComplaints(filters?: {
  property_id?: string;
  status?: string;
  priority?: string;
  category_id?: string;
  search?: string;
  reported_by?: string;
  assigned_to?: string;
}) {
  let query = supabase
    .from('complaints')
    .select(`
      *,
      categories(name, default_priority),
      buildings(name),
      assignments(technician_id, assignment_status, accepted_at),
      profiles!reported_by(full_name, email)
    `)
    .order('created_at', { ascending: false });

  if (filters?.property_id) query = query.eq('property_id', filters.property_id);
  if (filters?.status) query = query.eq('status', filters.status);
  if (filters?.priority) query = query.eq('priority', filters.priority);
  if (filters?.category_id) query = query.eq('category_id', filters.category_id);
  if (filters?.reported_by) query = query.eq('reported_by', filters.reported_by);
  if (filters?.search) {
    query = query.ilike('title', `%${filters.search}%`).or(`description.ilike.%${filters.search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data as Complaint[];
}

export async function getComplaintById(id: string) {
  const { data, error } = await supabase
    .from('complaints')
    .select(`
      *,
      categories(*),
      buildings(*),
      units(unit_number),
      profiles!reported_by(full_name, email, phone),
      assignments(*, profiles!technician_id(full_name, email)),
      complaint_attachments(*),
      work_logs(*, profiles!technician_id(full_name)),
      complaint_status_history(*, profiles!changed_by(full_name)),
      feedback(*)
    `)
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
}

export async function createComplaint(input: {
  property_id: string;
  reported_by: string;
  category_id?: string;
  building_id?: string;
  unit_id?: string;
  title: string;
  description: string;
  priority: string;
  location_description?: string;
  due_at?: string;
  files?: File[];
}) {
  const {
    property_id, reported_by, category_id, building_id, unit_id,
    title, description, priority, location_description, due_at, files,
  } = input;

  // Generate ticket number via RPC
  let ticket_number: string | null = null;
  try {
    const { data: tn } = await supabase.rpc('generate_ticket_number', { p_property_id: property_id });
    ticket_number = tn as string;
  } catch {
    // fallback
  }

  const complaintInsert: ComplaintInsert = {
    property_id,
    reported_by,
    category_id,
    building_id,
    unit_id,
    title,
    description,
    priority,
    status: 'submitted',
    location_description,
    due_at,
    ticket_number,
  };

  const { data: complaint, error } = await supabase
    .from('complaints')
    .insert(complaintInsert)
    .select()
    .single();
  if (error) throw error;

  // Upload attachments
  if (files && files.length) {
    for (const file of files) {
      await uploadAttachment(complaint.id, property_id, reported_by, file);
    }
  }

  return complaint;
}

async function uploadAttachment(complaintId: string, propertyId: string, uploadedBy: string, file: File) {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
  const path = `${propertyId}/${complaintId}/issue-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('complaint-attachments')
    .upload(path, file, { cacheControl: '3600', upsert: false });
  if (uploadError) throw uploadError;

  const { error: insertError } = await supabase.from('complaint_attachments').insert({
    complaint_id: complaintId,
    storage_path: path,
    attachment_type: 'issue_photo',
    uploaded_by: uploadedBy,
  });
  if (insertError) throw insertError;
}

export async function getAttachmentUrl(storagePath: string) {
  const { data } = await supabase.storage
    .from('complaint-attachments')
    .createSignedUrl(storagePath, 3600);
  return data?.signedUrl;
}

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('name');
  if (error) throw error;
  return data as Category[];
}

export async function getTechniciansForProperty(propertyId: string) {
  const { data, error } = await supabase
    .from('memberships')
    .select(`
      *,
      profiles(full_name, email, phone)
    `)
    .eq('organization_id', propertyId)
    .eq('role', 'technician');
  if (error) throw error;
  return data;
}

export async function getNotifications(userId: string) {
  const { data, error } = await supabase
    .from('notifications')
    .select(`
      *,
      complaints(ticket_number, title)
    `)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as Notification[];
}

export async function markNotificationRead(id: string) {
  const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  if (error) throw error;
}

export async function getFeedback(complaintId: string) {
  const { data, error } = await supabase
    .from('feedback')
    .select('*')
    .eq('complaint_id', complaintId)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function submitFeedback(input: {
  complaint_id: string;
  resident_id: string;
  rating: number;
  comments?: string;
}) {
  const { error } = await supabase.from('feedback').insert(input);
  if (error) throw error;
}

export async function getProfiles() {
  const { data, error } = await supabase.from('profiles').select('*').order('full_name');
  if (error) throw error;
  return data as Profile[];
}
