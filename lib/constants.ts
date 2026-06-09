export const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  manager: 'Manager',
  team_leader: 'Team Leader',
  telecaller: 'Telecaller',
  loan_officer: 'Loan Officer',
  verification_team: 'Verification Team',
  accounts_team: 'Accounts Team'
};

export const LEAD_STATUSES = [
  { value: 'new_lead', label: 'New Lead' },
  { value: 'not_contacted', label: 'Not Contacted' },
  { value: 'call_attempted', label: 'Call Attempted' },
  { value: 'interested', label: 'Interested' },
  { value: 'follow_up_required', label: 'Follow-Up Required' },
  { value: 'documents_pending', label: 'Documents Pending' },
  { value: 'documents_received', label: 'Documents Received' },
  { value: 'verification_pending', label: 'Verification Pending' },
  { value: 'bank_submitted', label: 'Bank Submitted' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'disbursed', label: 'Disbursed' },
  { value: 'closed_won', label: 'Closed Won' },
  { value: 'closed_lost', label: 'Closed Lost' },
  { value: 'fake_spam', label: 'Fake / Spam' }
];
