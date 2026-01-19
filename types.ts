export interface JobApplication {
  id: number;
  user_id: number | null;

  company_name: string;
  company_website: string | null;
  company_location: string;

  job_title: string;
  job_description: string | null;
  job_type: string;
  work_mode: string;

  salary: string | null;
  currency: string | null;

  status: string;
  applied_at: string;

  recruiter_email: string | null;
  job_posting_url: string | null;

  notes: string | null;
  priority: string | null;

  created_at: string;
  updated_at: string | null;
}

export interface ApplicationDetails {
  job_title: string;
  company_name: string;
  company_location: string;
  job_type: string;
  work_mode: string;
  status: string;
  date_applied: string;
  priority: string;
  company_website?: string;
  job_description?: string;
  salary?: string;
  currency?: string;
  recruiter_email?: string;
  job_posting_url?: string;
  notes?: string;
}
/*
id, company_name, company_website, company_location, job_title, job_type, work_mode, status, applied_at, created_at
*/
