export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      cohorts: {
        Row: {
          created_at: string
          id: string
          name_ar: string
          name_en: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name_ar: string
          name_en: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          name_ar?: string
          name_en?: string
          slug?: string
        }
        Relationships: []
      }
      directory_entries: {
        Row: {
          active: boolean
          cohort_id: string
          created_at: string
          description_ar: string
          description_en: string
          id: string
          location_ar: string
          location_en: string
          steps_ar: string[]
          steps_en: string[]
          title_ar: string
          title_en: string
          updated_at: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          cohort_id: string
          created_at?: string
          description_ar: string
          description_en: string
          id?: string
          location_ar: string
          location_en: string
          steps_ar?: string[]
          steps_en?: string[]
          title_ar: string
          title_en: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          active?: boolean
          cohort_id?: string
          created_at?: string
          description_ar?: string
          description_en?: string
          id?: string
          location_ar?: string
          location_en?: string
          steps_ar?: string[]
          steps_en?: string[]
          title_ar?: string
          title_en?: string
          updated_at?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "directory_entries_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "directory_entries_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      known_issues: {
        Row: {
          cohort_id: string
          created_at: string
          created_by: string | null
          id: string
          resolved_at: string | null
          status: Database["public"]["Enums"]["known_issue_status"]
          summary_ar: string
          summary_en: string
          title_ar: string
          title_en: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cohort_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["known_issue_status"]
          summary_ar: string
          summary_en: string
          title_ar: string
          title_en: string
          updated_at?: string
        }
        Update: {
          cohort_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["known_issue_status"]
          summary_ar?: string
          summary_en?: string
          title_ar?: string
          title_en?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "known_issues_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "known_issues_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body_ar: string
          body_en: string
          created_at: string
          dedupe_key: string
          id: string
          known_issue_id: string | null
          read_at: string | null
          ticket_id: string | null
          title_ar: string
          title_en: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body_ar: string
          body_en: string
          created_at?: string
          dedupe_key: string
          id?: string
          known_issue_id?: string | null
          read_at?: string | null
          ticket_id?: string | null
          title_ar: string
          title_en: string
          user_id: string
        }
        Update: {
          body_ar?: string
          body_en?: string
          created_at?: string
          dedupe_key?: string
          id?: string
          known_issue_id?: string | null
          read_at?: string | null
          ticket_id?: string | null
          title_ar?: string
          title_en?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_known_issue_id_fkey"
            columns: ["known_issue_id"]
            isOneToOne: false
            referencedRelation: "known_issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          cohort_id: string | null
          created_at: string
          full_name: string
          id: string
          is_demo: boolean
          preferred_language: string
        }
        ComputedFields: never
        Insert: {
          cohort_id?: string | null
          created_at?: string
          full_name: string
          id: string
          is_demo?: boolean
          preferred_language?: string
        }
        Update: {
          cohort_id?: string | null
          created_at?: string
          full_name?: string
          id?: string
          is_demo?: boolean
          preferred_language?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          author_id: string | null
          author_type: Database["public"]["Enums"]["message_author"]
          body: string
          created_at: string
          id: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          author_type: Database["public"]["Enums"]["message_author"]
          body: string
          created_at?: string
          id?: string
          ticket_id: string
        }
        Update: {
          author_id?: string | null
          author_type?: Database["public"]["Enums"]["message_author"]
          body?: string
          created_at?: string
          id?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_status_events: {
        Row: {
          actor_id: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["ticket_status"] | null
          id: string
          note: string | null
          ticket_id: string
          to_status: Database["public"]["Enums"]["ticket_status"]
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["ticket_status"] | null
          id?: string
          note?: string | null
          ticket_id: string
          to_status: Database["public"]["Enums"]["ticket_status"]
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["ticket_status"] | null
          id?: string
          note?: string | null
          ticket_id?: string
          to_status?: Database["public"]["Enums"]["ticket_status"]
        }
        Relationships: [
          {
            foreignKeyName: "ticket_status_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ticket_status_events_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          ai_confidence: number | null
          ai_followup_questions: string[]
          ai_language: string | null
          ai_model: string | null
          ai_reply: string | null
          assigned_to: string | null
          category: string
          cohort_id: string
          created_at: string
          decision: Database["public"]["Enums"]["ticket_decision"] | null
          details: string
          id: string
          matched_directory_entry_id: string | null
          matched_known_issue_id: string | null
          prompt_version: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          student_id: string
          title: string
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency_level"]
          urgent: boolean
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: number | null
          ai_followup_questions?: string[]
          ai_language?: string | null
          ai_model?: string | null
          ai_reply?: string | null
          assigned_to?: string | null
          category?: string
          cohort_id: string
          created_at?: string
          decision?: Database["public"]["Enums"]["ticket_decision"] | null
          details: string
          id?: string
          matched_directory_entry_id?: string | null
          matched_known_issue_id?: string | null
          prompt_version?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          student_id: string
          title: string
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency_level"]
          urgent?: boolean
        }
        Update: {
          ai_confidence?: number | null
          ai_followup_questions?: string[]
          ai_language?: string | null
          ai_model?: string | null
          ai_reply?: string | null
          assigned_to?: string | null
          category?: string
          cohort_id?: string
          created_at?: string
          decision?: Database["public"]["Enums"]["ticket_decision"] | null
          details?: string
          id?: string
          matched_directory_entry_id?: string | null
          matched_known_issue_id?: string | null
          prompt_version?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          student_id?: string
          title?: string
          updated_at?: string
          urgency?: Database["public"]["Enums"]["urgency_level"]
          urgent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "tickets_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_matched_directory_entry_id_fkey"
            columns: ["matched_directory_entry_id"]
            isOneToOne: false
            referencedRelation: "directory_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_matched_known_issue_id_fkey"
            columns: ["matched_known_issue_id"]
            isOneToOne: false
            referencedRelation: "known_issues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tickets_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_ticket: {
        Args: { _ticket_id: string }
        Returns: {
          ai_confidence: number | null
          ai_followup_questions: string[]
          ai_language: string | null
          ai_model: string | null
          ai_reply: string | null
          assigned_to: string | null
          category: string
          cohort_id: string
          created_at: string
          decision: Database["public"]["Enums"]["ticket_decision"] | null
          details: string
          id: string
          matched_directory_entry_id: string | null
          matched_known_issue_id: string | null
          prompt_version: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          student_id: string
          title: string
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency_level"]
          urgent: boolean
        }
        SetofOptions: {
          from: "*"
          to: "tickets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      can_access_ticket: { Args: { _ticket_id: string }; Returns: boolean }
      change_ticket_status: {
        Args: {
          _next: Database["public"]["Enums"]["ticket_status"]
          _note: string
          _ticket_id: string
        }
        Returns: {
          ai_confidence: number | null
          ai_followup_questions: string[]
          ai_language: string | null
          ai_model: string | null
          ai_reply: string | null
          assigned_to: string | null
          category: string
          cohort_id: string
          created_at: string
          decision: Database["public"]["Enums"]["ticket_decision"] | null
          details: string
          id: string
          matched_directory_entry_id: string | null
          matched_known_issue_id: string | null
          prompt_version: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          student_id: string
          title: string
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency_level"]
          urgent: boolean
        }
        SetofOptions: {
          from: "*"
          to: "tickets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      complete_own_profile: {
        Args: { _cohort_id: string; _full_name: string; _language: string }
        Returns: {
          cohort_id: string | null
          created_at: string
          full_name: string
          id: string
          is_demo: boolean
          preferred_language: string
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_ticket: {
        Args: {
          _category: string
          _confidence: number
          _decision: Database["public"]["Enums"]["ticket_decision"]
          _details: string
          _directory_entry_id: string
          _followup_questions: string[]
          _known_issue_id: string
          _language: string
          _model: string
          _prompt_version: string
          _reply: string
          _title: string
          _urgent: boolean
        }
        Returns: {
          ai_confidence: number | null
          ai_followup_questions: string[]
          ai_language: string | null
          ai_model: string | null
          ai_reply: string | null
          assigned_to: string | null
          category: string
          cohort_id: string
          created_at: string
          decision: Database["public"]["Enums"]["ticket_decision"] | null
          details: string
          id: string
          matched_directory_entry_id: string | null
          matched_known_issue_id: string | null
          prompt_version: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          student_id: string
          title: string
          updated_at: string
          urgency: Database["public"]["Enums"]["urgency_level"]
          urgent: boolean
        }
        SetofOptions: {
          from: "*"
          to: "tickets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      current_cohort_id: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
    }
    Enums: {
      app_role: "student" | "rep" | "admin"
      known_issue_status: "open" | "in_progress" | "resolved"
      message_author: "student" | "rep" | "ai"
      ticket_decision:
        | "already_in_progress"
        | "route_to"
        | "escalate_urgent"
        | "needs_rep"
        | "needs_info"
      ticket_status:
        | "open"
        | "triaged"
        | "in_progress"
        | "waiting_student"
        | "resolved"
        | "closed"
        | "reopened"
        | "duplicate_of_known_issue"
      urgency_level: "normal" | "high" | "critical"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["student", "rep", "admin"],
      known_issue_status: ["open", "in_progress", "resolved"],
      message_author: ["student", "rep", "ai"],
      ticket_decision: [
        "already_in_progress",
        "route_to",
        "escalate_urgent",
        "needs_rep",
        "needs_info",
      ],
      ticket_status: [
        "open",
        "triaged",
        "in_progress",
        "waiting_student",
        "resolved",
        "closed",
        "reopened",
        "duplicate_of_known_issue",
      ],
      urgency_level: ["normal", "high", "critical"],
    },
  },
} as const
