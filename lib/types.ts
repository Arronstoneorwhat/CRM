export type Role =
  | 'super_admin'
  | 'admin'
  | 'manager'
  | 'team_leader'
  | 'telecaller'
  | 'loan_officer'
  | 'verification_team'
  | 'accounts_team';

export type LeadStatus =
  | 'new_lead'
  | 'not_contacted'
  | 'call_attempted'
  | 'interested'
  | 'follow_up_required'
  | 'documents_pending'
  | 'documents_received'
  | 'verification_pending'
  | 'bank_submitted'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'disbursed'
  | 'closed_won'
  | 'closed_lost'
  | 'fake_spam';

export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Lead {
  id: string;
  full_name: string;
  phone: string;
  alternate_phone?: string;
  email?: string;
  city?: string;
  state?: string;
  address?: string;
  loan_type: string;
  loan_amount: number;
  employment_type: string;
  salary?: number;
  business_income?: number;
  existing_emi?: number;
  cibil_score?: number;
  company_name?: string;
  occupation?: string;
  pan?: string;
  aadhaar?: string;
  source: string;
  assigned_to?: string;
  priority: LeadPriority;
  status: LeadStatus;
  last_contacted_at?: string;
  follow_up_at?: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

// Chat Message
export interface ChatMessage {
  id: string;
  thread_id: string;
  sender_uid: string;
  sender_name: string;
  recipient_uid?: string;
  recipient_name?: string;
  message: string;
  created_at: string;
}

// Document Types
export type DocumentCategory = 
  | 'aadhaar' 
  | 'pan' 
  | 'salary_slip' 
  | 'bank_statement' 
  | 'gst' 
  | 'itr' 
  | 'passport_photo' 
  | 'business_documents' 
  | 'address_proof' 
  | 'other';

export interface Document {
  id: string;
  lead_id: string;
  employee_id: string;
  uploaded_by_uid: string;
  uploaded_by_name: string;
  file_name: string;
  file_path: string;
  file_type: string;
  category: DocumentCategory;
  storage_url: string;
  uploaded_at: string;
  verified_by?: string;
  verified_at?: string;
}

// Audit Log
export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  changes: Record<string, any>;
  created_at: string;
}

// Employee Share Link
export interface EmployeeShareLink {
  id: string;
  employee_id: string;
  employee_name: string;
  share_token: string;
  created_at: string;
  expires_at: string;
  is_active: boolean;
}

// Settings
export interface UserSettings {
  user_id: string;
  theme: 'light' | 'dark' | 'auto';
  notifications_email: boolean;
  notifications_sms: boolean;
  notifications_push: boolean;
  language: string;
  updated_at: string;
}

export interface SystemSettings {
  app_name: string;
  app_version: string;
  support_email: string;
  support_phone: string;
  max_file_size: number;
  allowed_file_types: string[];
  chat_retention_days: number;
  updated_at: string;
}

// Notification
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  related_entity_type?: string;
  related_entity_id?: string;
  is_read: boolean;
  created_at: string;
}
