import supabase from "./supabase-client";
import { Database } from "@/database.types";

type JobApplicationInsert =
  Database["public"]["Tables"]["job_application"]["Insert"];

export const createApplication = async (data: JobApplicationInsert) => {
  const { error } = await supabase
    .from("job_application")
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .insert(data as any)
    .single();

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
