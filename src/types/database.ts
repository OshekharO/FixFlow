export type Database = {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string;
          name: string;
          slug: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          status?: string;
          created_at?: string;
        };
      };
      properties: {
        Row: {
          id: string;
          organization_id: string;
          name: string;
          address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          name: string;
          address?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          name?: string;
          address?: string | null;
          created_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          phone: string | null;
          avatar_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          email?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      memberships: {
        Row: {
          id: string;
          user_id: string;
          organization_id: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          organization_id: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          organization_id?: string;
          role?: string;
          created_at?: string;
        };
      };
      buildings: {
        Row: {
          id: string;
          property_id: string;
          name: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          name: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          name?: string;
        };
      };
      units: {
        Row: {
          id: string;
          building_id: string;
          unit_number: string;
        };
        Insert: {
          id?: string;
          building_id: string;
          unit_number: string;
        };
        Update: {
          id?: string;
          building_id?: string;
          unit_number?: string;
        };
      };
      unit_memberships: {
        Row: {
          id: string;
          unit_id: string;
          user_id: string;
        };
        Insert: {
          id?: string;
          unit_id: string;
          user_id: string;
        };
        Update: {
          id?: string;
          unit_id?: string;
          user_id?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          default_priority: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          default_priority?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          default_priority?: string;
          is_active?: boolean;
        };
      };
      complaints: {
        Row: {
          id: string;
          ticket_number: string | null;
          property_id: string;
          reported_by: string;
          category_id: string | null;
          building_id: string | null;
          unit_id: string | null;
          title: string;
          description: string;
          priority: string;
          status: string;
          location_description: string | null;
          due_at: string | null;
          resolved_at: string | null;
          closed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          ticket_number?: string | null;
          property_id: string;
          reported_by: string;
          category_id?: string | null;
          building_id?: string | null;
          unit_id?: string | null;
          title: string;
          description: string;
          priority?: string;
          status?: string;
          location_description?: string | null;
          due_at?: string | null;
          resolved_at?: string | null;
          closed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          ticket_number?: string | null;
          property_id?: string;
          reported_by?: string;
          category_id?: string | null;
          building_id?: string | null;
          unit_id?: string | null;
          title?: string;
          description?: string;
          priority?: string;
          status?: string;
          location_description?: string | null;
          due_at?: string | null;
          resolved_at?: string | null;
          closed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      complaint_attachments: {
        Row: {
          id: string;
          complaint_id: string;
          storage_path: string;
          attachment_type: string;
          uploaded_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          storage_path: string;
          attachment_type: string;
          uploaded_by: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          storage_path?: string;
          attachment_type?: string;
          uploaded_by?: string;
          created_at?: string;
        };
      };
      assignments: {
        Row: {
          id: string;
          complaint_id: string;
          technician_id: string;
          assigned_by: string | null;
          assignment_status: string;
          assigned_at: string;
          accepted_at: string | null;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          technician_id: string;
          assigned_by?: string | null;
          assignment_status?: string;
          assigned_at?: string;
          accepted_at?: string | null;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          technician_id?: string;
          assigned_by?: string | null;
          assignment_status?: string;
          assigned_at?: string;
          accepted_at?: string | null;
          completed_at?: string | null;
        };
      };
      work_logs: {
        Row: {
          id: string;
          complaint_id: string;
          technician_id: string;
          action: string;
          remarks: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          technician_id: string;
          action: string;
          remarks?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          technician_id?: string;
          action?: string;
          remarks?: string | null;
          created_at?: string;
        };
      };
      complaint_status_history: {
        Row: {
          id: string;
          complaint_id: string;
          old_status: string | null;
          new_status: string;
          changed_by: string | null;
          remarks: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          old_status?: string | null;
          new_status: string;
          changed_by?: string | null;
          remarks?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          old_status?: string | null;
          new_status?: string;
          changed_by?: string | null;
          remarks?: string | null;
          created_at?: string;
        };
      };
      sla_rules: {
        Row: {
          id: string;
          property_id: string;
          category_id: string | null;
          priority: string;
          resolution_minutes: number;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          property_id: string;
          category_id?: string | null;
          priority: string;
          resolution_minutes: number;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          property_id?: string;
          category_id?: string | null;
          priority?: string;
          resolution_minutes?: number;
          is_active?: boolean;
        };
      };
      escalation_rules: {
        Row: {
          id: string;
          property_id: string;
          overdue_minutes: number;
          target_role: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          property_id: string;
          overdue_minutes: number;
          target_role: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          property_id?: string;
          overdue_minutes?: number;
          target_role?: string;
          is_active?: boolean;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          complaint_id: string | null;
          title: string;
          message: string;
          notification_type: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          complaint_id?: string | null;
          title: string;
          message: string;
          notification_type?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          complaint_id?: string | null;
          title?: string;
          message?: string;
          notification_type?: string;
          is_read?: boolean;
          created_at?: string;
        };
      };
      email_jobs: {
        Row: {
          id: string;
          event_type: string;
          recipient_email: string;
          complaint_id: string | null;
          payload: Json;
          idempotency_key: string;
          status: string;
          attempt_count: number;
          last_error: string | null;
          created_at: string;
          sent_at: string | null;
        };
        Insert: {
          id?: string;
          event_type: string;
          recipient_email: string;
          complaint_id?: string | null;
          payload?: Json;
          idempotency_key: string;
          status?: string;
          attempt_count?: number;
          last_error?: string | null;
          created_at?: string;
          sent_at?: string | null;
        };
        Update: {
          id?: string;
          event_type?: string;
          recipient_email?: string;
          complaint_id?: string | null;
          payload?: Json;
          idempotency_key?: string;
          status?: string;
          attempt_count?: number;
          last_error?: string | null;
          created_at?: string;
          sent_at?: string | null;
        };
      };
      email_preferences: {
        Row: {
          id: string;
          user_id: string;
          email_enabled: boolean;
          complaint_updates_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          email_enabled?: boolean;
          complaint_updates_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          email_enabled?: boolean;
          complaint_updates_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      feedback: {
        Row: {
          id: string;
          complaint_id: string;
          resident_id: string;
          rating: number;
          comments: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          resident_id: string;
          rating: number;
          comments?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          resident_id?: string;
          rating?: number;
          comments?: string | null;
          created_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id: string;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string;
          metadata?: Json;
          created_at?: string;
        };
      };
      escalation_events: {
        Row: {
          id: string;
          complaint_id: string;
          escalation_rule_id: string | null;
          event_key: string;
          escalated_to: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          complaint_id: string;
          escalation_rule_id?: string | null;
          event_key: string;
          escalated_to: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          complaint_id?: string;
          escalation_rule_id?: string | null;
          event_key?: string;
          escalated_to?: string;
          created_at?: string;
        };
      };
      recurring_issue_flags: {
        Row: {
          id: string;
          property_id: string;
          category_id: string;
          building_id: string | null;
          location_description: string | null;
          occurrence_count: number;
          detected_at: string;
          status: string;
        };
        Insert: {
          id?: string;
          property_id: string;
          category_id: string;
          building_id?: string | null;
          location_description?: string | null;
          occurrence_count?: number;
          detected_at?: string;
          status?: string;
        };
        Update: {
          id?: string;
          property_id?: string;
          category_id?: string;
          building_id?: string | null;
          location_description?: string | null;
          occurrence_count?: number;
          detected_at?: string;
          status?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      compute_assignment_score: {
        Args: {
          p_technician_id: string;
          p_category_id: string;
          p_property_id: string;
          p_priority: string;
        };
        Returns: number;
      };
      create_email_job: {
        Args: {
          p_event_type: string;
          p_recipient_email: string;
          p_complaint_id: string;
          p_payload: Json;
          p_idempotency_key: string;
        };
        Returns: string;
      };
      generate_ticket_number: {
        Args: {
          p_property_id: string;
        };
        Returns: string;
      };
      record_audit: {
        Args: {
          p_actor_id: string;
          p_action: string;
          p_entity_type: string;
          p_entity_id: string;
          p_metadata: Json;
        };
        Returns: void;
      };
      transition_complaint_status: {
        Args: {
          p_complaint_id: string;
          p_new_status: string;
          p_changed_by: string;
          p_remarks: string;
        };
        Returns: void;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type Json =
  | string
  | number
  | boolean
  | null
  | Json[]
  | { [key: string]: Json };
