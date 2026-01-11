"use client";

import { JobApplication } from "@/lib/types";

const JobCard = ({
  id,
  company_name,
  company_location,
  job_title,
  job_type,
  work_mode,
  status,
  applied_at,
  created_at,
}: JobApplication) => {
  return (
    <div
      key={id}
      className="job-card relative overflow-auto rounded-2xl border"
    >
      <div className="card-title">
        <h1 className="job-title px-2 pt-2 text-2xl font-bold tracking-tight">
          {job_title}
        </h1>
        <div className="company-info flex justify-between px-2">
          <h2 className="company-name text-md tracking-wide">{company_name}</h2>
          <div className="line pt-0.5 text-end text-sm opacity-80">
            <p>{company_location}</p>
            <p>
              {job_type} | {work_mode}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-foreground text-background absolute top-0 right-0 p-2">
        <p className="text-sm">{status}</p>
      </div>

      <p className="text-end text-xs">Applied at {applied_at}</p>
      <p className="text-end text-xs">Created at {created_at}</p>
    </div>
  );
};

export default JobCard;
