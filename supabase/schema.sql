-- Supabase schema for Loan Aggregator CRM

create extension if not exists pgcrypto;

-- Core roles and permissions
create table if not exists roles (
  id serial primary key,
  slug text unique not null,
  label text not null,
  description text
);

create table if not exists permissions (
  id serial primary key,
  slug text unique not null,
  label text not null,
  description text
);

create table if not exists role_permissions (
  role_id int references roles(id) on delete cascade,
  permission_id int references permissions(id) on delete cascade,
  primary key(role_id, permission_id)
);

-- Employee profile store linked to Supabase auth
create table if not exists employees (
  id uuid primary key default gen_random_uuid(),
  auth_uid uuid unique references auth.users(id) on delete cascade,
  employee_code text unique not null,
  full_name text not null,
  email text not null,
  phone text not null,
  role_id int not null references roles(id),
  team text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_employees_role_id on employees(role_id);
create index if not exists idx_employees_email on employees(email);
create index if not exists idx_employees_phone on employees(phone);

create table if not exists lead_sources (
  id serial primary key,
  slug text unique not null,
  label text not null
);

create table if not exists lenders (
  id serial primary key,
  name text not null,
  type text not null,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  full_name text not null,
  phone text not null,
  alternate_phone text,
  email text,
  city text,
  state text,
  address text,
  loan_type text not null,
  loan_amount numeric(14,2) not null,
  employment_type text not null,
  salary numeric(14,2),
  business_income numeric(14,2),
  existing_emi numeric(14,2),
  cibil_score int,
  company_name text,
  occupation text,
  pan text,
  aadhaar text,
  source_id int references lead_sources(id),
  priority text not null default 'medium',
  status text not null default 'new_lead',
  assigned_to uuid references employees(id),
  last_contacted_at timestamptz,
  follow_up_at timestamptz,
  tags text[] default array[]::text[],
  duplicate_score int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_leads_phone on leads(phone);
create index if not exists idx_leads_pan on leads(pan);
create index if not exists idx_leads_aadhaar on leads(aadhaar);
create index if not exists idx_leads_assigned_to on leads(assigned_to);
create index if not exists idx_leads_status on leads(status);
create index if not exists idx_leads_source on leads(source_id);

create table if not exists lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  employee_id uuid references employees(id) on delete set null,
  note text not null,
  note_type text not null default 'call',
  created_at timestamptz not null default now()
);

create index if not exists idx_lead_notes_lead_id on lead_notes(lead_id);

create table if not exists lead_activity_logs (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  employee_id uuid references employees(id) on delete set null,
  action text not null,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_lead_activity_logs_lead_id on lead_activity_logs(lead_id);

create table if not exists lead_assignments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  employee_id uuid references employees(id) on delete cascade,
  assigned_by uuid references employees(id) on delete set null,
  assigned_at timestamptz not null default now(),
  method text not null default 'manual'
);

create index if not exists idx_lead_assignments_employee_id on lead_assignments(employee_id);
create index if not exists idx_lead_assignments_lead_id on lead_assignments(lead_id);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  employee_id uuid references employees(id) on delete set null,
  uploaded_by_uid text,
  uploaded_by_name text,
  file_name text not null,
  file_path text not null,
  file_type text not null,
  category text not null,
  storage_url text not null,
  uploaded_at timestamptz not null default now()
);

create index if not exists idx_documents_lead_id on documents(lead_id);

create table if not exists followups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  employee_id uuid references employees(id) on delete set null,
  followup_at timestamptz not null,
  status text not null default 'pending',
  note text,
  created_at timestamptz not null default now()
);

create index if not exists idx_followups_lead_id on followups(lead_id);
create index if not exists idx_followups_followup_at on followups(followup_at);

create table if not exists loan_applications (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads(id) on delete cascade,
  lender_id int references lenders(id) on delete set null,
  application_identifier text unique,
  status text not null default 'bank_submitted',
  requested_amount numeric(14,2),
  approved_amount numeric(14,2),
  rejection_reason text,
  submitted_at timestamptz,
  reviewed_at timestamptz,
  disbursed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_loan_applications_lead_id on loan_applications(lead_id);
create index if not exists idx_loan_applications_lender_id on loan_applications(lender_id);

create table if not exists employee_attendance (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid references employees(id) on delete cascade,
  login_at timestamptz not null,
  logout_at timestamptz,
  ip_address text,
  device_info text
);

create index if not exists idx_employee_attendance_employee_id on employee_attendance(employee_id);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid references employees(id) on delete cascade,
  title text not null,
  message text not null,
  category text not null,
  is_read boolean not null default false,
  data jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_notifications_employee_id on notifications(employee_id);
create index if not exists idx_notifications_is_read on notifications(is_read);

create table if not exists chat_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid references employees(id) on delete cascade,
  recipient_id uuid references employees(id) on delete cascade,
  thread_id text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_messages_thread_id on chat_messages(thread_id);
create index if not exists idx_chat_messages_recipient_id on chat_messages(recipient_id);

create table if not exists incentives (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid references employees(id) on delete cascade,
  month date not null,
  target_amount numeric(14,2) not null,
  achieved_amount numeric(14,2) not null,
  pending_amount numeric(14,2) not null,
  payout_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists idx_incentives_employee_id on incentives(employee_id);

create table if not exists performance_metrics (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid references employees(id) on delete cascade,
  period_date date not null,
  leads_handled int not null default 0,
  calls_attempted int not null default 0,
  notes_added int not null default 0,
  followups_completed int not null default 0,
  deals_closed int not null default 0,
  conversion_rate numeric(5,2),
  disbursement_amount numeric(14,2),
  created_at timestamptz not null default now()
);

create index if not exists idx_performance_metrics_employee_id on performance_metrics(employee_id);
create index if not exists idx_performance_metrics_period_date on performance_metrics(period_date);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid references employees(id) on delete set null,
  action text not null,
  resource text,
  metadata jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_employee_id on audit_logs(employee_id);
create index if not exists idx_audit_logs_created_at on audit_logs(created_at);

-- Seed default roles and sources
insert into roles (slug, label, description)
values
('super_admin', 'Super Admin', 'Full platform access'),
('admin', 'Admin', 'Admin access and user management'),
('manager', 'Manager', 'Team performance and reports'),
('team_leader', 'Team Leader', 'Team-level supervision'),
('telecaller', 'Telecaller', 'Lead outreach'),
('loan_officer', 'Loan Officer', 'Loan submission and follow-up'),
('verification_team', 'Verification Team', 'Document validation'),
('accounts_team', 'Accounts Team', 'Disbursement and payout processing')
on conflict (slug) do nothing;

insert into lead_sources (slug, label)
values
('website', 'Website'),
('chatbot', 'Chatbot'),
('facebook_ads', 'Facebook Ads'),
('google_ads', 'Google Ads'),
('bank_referral', 'Bank Referral'),
('third_party', 'Third-party Provider'),
('manual_entry', 'Manual Entry'),
('employee_added', 'Employee Added')
on conflict (slug) do nothing;

insert into lenders (name, type)
values
('HDFC Bank', 'Bank'),
('ICICI Bank', 'Bank'),
('Bajaj Finserv', 'NBFC'),
('Tata Capital', 'NBFC')
on conflict (name) do nothing;
