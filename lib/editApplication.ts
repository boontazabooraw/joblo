import { ApplicationDetails } from "@/types";
import supabase from "./supabase-client";
import { Database } from "@/database.types";

type JobApplicationUpdate =
  Database["public"]["Tables"]["job_application"]["Update"];

export const editApplication = async (
  datus: JobApplicationUpdate,
  id: number,
) => {
  const payload = {
    job_title: datus.job_title,
    company_name: datus.company_name,
    company_location: datus.company_location,
    job_type: datus.job_type,
    work_mode: datus.work_mode,
    status: datus.status,
    applied_at: datus.applied_at,
    priority: datus.priority,
    company_website: datus.company_website,
    job_description: datus.job_description,
    salary: datus.salary,
    currency: datus.currency,
    recruiter_email: datus.recruiter_email,
    job_posting_url: datus.job_posting_url,
    notes: datus.notes,
  };
  const { data, error } = await supabase
    .from("job_application")
    .update(payload as never)
    .eq("id", id);

  if (error) throw new Error(`${error.message} : ${error.cause}`);
};

/*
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
*/
