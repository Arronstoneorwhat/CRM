-- Row-level security policies for Loan Aggregator CRM

-- Helper functions
create or replace function public.user_role() returns text language sql stable as $$
  select roles.slug
  from roles
  join employees on employees.role_id = roles.id
  where employees.auth_uid = auth.uid();
$$;

create or replace function public.is_admin() returns boolean language sql stable as $$
  select public.user_role() in ('super_admin', 'admin');
$$;

create or replace function public.is_manager() returns boolean language sql stable as $$
  select public.user_role() in ('super_admin', 'admin', 'manager', 'team_leader');
$$;

create or replace function public.is_assigned_employee(record leads) returns boolean language sql stable as $$
  select record.assigned_to is not null and record.assigned_to = (
    select id from employees where auth_uid = auth.uid()
  );
$$;

-- Enable RLS
alter table employees enable row level security;
alter table leads enable row level security;
alter table documents enable row level security;
alter table lead_notes enable row level security;
alter table lead_activity_logs enable row level security;
alter table lead_assignments enable row level security;
alter table followups enable row level security;
alter table loan_applications enable row level security;
alter table notifications enable row level security;
alter table chat_messages enable row level security;
alter table incentives enable row level security;
alter table performance_metrics enable row level security;
alter table audit_logs enable row level security;

-- Employees
create policy "Employees can read their profile" on employees for select using (
  auth.uid() is not null and auth.uid() = auth_uid
);
create policy "Admins can manage employees" on employees for all using (
  public.is_admin()
);
create policy "Employees can update their profile" on employees for update using (
  auth.uid() is not null and auth.uid() = auth_uid
);

-- Leads
create policy "Allow admin and managers to read all leads" on leads for select using (
  public.is_manager()
);
create policy "Allow assigned employee to read leads" on leads for select using (
  public.is_assigned_employee(leads)
);
create policy "Allow admin and managers to insert leads" on leads for insert using (
  public.is_manager()
);
create policy "Allow assigned employee and managers to update leads" on leads for update using (
  public.is_manager() or public.is_assigned_employee(leads)
);
create policy "Allow managers to delete leads" on leads for delete using (
  public.is_manager()
);

-- Documents
create policy "Admins and assigned employees can access documents" on documents for select using (
  exists(select 1 from leads where leads.id = documents.lead_id and (public.is_assigned_employee(leads) or public.is_manager()))
);
create policy "Upload documents for assigned leads" on documents for insert using (
  exists(select 1 from leads where leads.id = documents.lead_id and public.is_assigned_employee(leads))
);
create policy "Admins can delete documents" on documents for delete using (
  public.is_admin()
);

-- Lead notes and activity logs
create policy "Assigned employees and managers can read notes" on lead_notes for select using (
  exists(select 1 from leads where leads.id = lead_notes.lead_id and (public.is_assigned_employee(leads) or public.is_manager()))
);
create policy "Assigned employees can add notes" on lead_notes for insert using (
  exists(select 1 from leads where leads.id = lead_notes.lead_id and public.is_assigned_employee(leads))
);
create policy "Admins and managers can update notes" on lead_notes for update using (
  public.is_manager()
);

create policy "Assigned employees and managers can read activity logs" on lead_activity_logs for select using (
  exists(select 1 from leads where leads.id = lead_activity_logs.lead_id and (public.is_assigned_employee(leads) or public.is_manager()))
);
create policy "Insert activity logs for assigned leads" on lead_activity_logs for insert using (
  exists(select 1 from leads where leads.id = lead_activity_logs.lead_id and public.is_assigned_employee(leads))
);

-- Followups
create policy "Followups accessible by assigned lead owner" on followups for select using (
  exists(select 1 from leads where leads.id = followups.lead_id and (public.is_assigned_employee(leads) or public.is_manager()))
);
create policy "Create followups for assigned leads" on followups for insert using (
  exists(select 1 from leads where leads.id = followups.lead_id and public.is_assigned_employee(leads))
);

-- Loan applications
create policy "Loan applications readable by assigned employee or manager" on loan_applications for select using (
  exists(select 1 from leads where leads.id = loan_applications.lead_id and (public.is_assigned_employee(leads) or public.is_manager()))
);
create policy "Loan applications can be inserted by managers and loan officers" on loan_applications for insert using (
  public.is_manager() or public.user_role() = 'loan_officer'
);
create policy "Loan applications can be updated by managers" on loan_applications for update using (
  public.is_manager()
);

-- Notifications
create policy "Employees can read their notifications" on notifications for select using (
  notifications.employee_id = (select id from employees where auth_uid = auth.uid())
);
create policy "Employees can insert their notifications" on notifications for insert using (
  notifications.employee_id = (select id from employees where auth_uid = auth.uid()) or public.is_manager()
);
create policy "Employees can update their notification status" on notifications for update using (
  notifications.employee_id = (select id from employees where auth_uid = auth.uid())
);

-- Chat
create policy "Chat participants can read messages" on chat_messages for select using (
  chat_messages.recipient_id = (select id from employees where auth_uid = auth.uid()) or chat_messages.sender_id = (select id from employees where auth_uid = auth.uid())
);
create policy "Chat participants can send messages" on chat_messages for insert using (
  chat_messages.sender_id = (select id from employees where auth_uid = auth.uid())
);

-- Incentives and performance metrics
create policy "Employees can read own incentives" on incentives for select using (
  incentives.employee_id = (select id from employees where auth_uid = auth.uid()) or public.is_manager()
);
create policy "Managers can insert and update incentives" on incentives for insert using (
  public.is_manager()
);
create policy "Employees can read own performance metrics" on performance_metrics for select using (
  performance_metrics.employee_id = (select id from employees where auth_uid = auth.uid()) or public.is_manager()
);

-- Audit logs
create policy "Managers can access audit logs" on audit_logs for select using (
  public.is_manager()
);
create policy "Audit entries can be inserted by service role" on audit_logs for insert using (auth.role() = 'service_role');
