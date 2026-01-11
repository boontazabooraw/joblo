"use client";

import { JobApplication } from "@/lib/types";
import {
  BriefcaseMetalIcon,
  ClockIcon,
  ClockUserIcon,
  MapPinIcon,
} from "@phosphor-icons/react";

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
        <div className="company-info flex flex-col justify-between px-2">
          <h2 className="company-name text-md tracking-wide">{company_name}</h2>
          <div className="job-info flex flex-col gap-2 pt-2 text-xs md:flex-row md:justify-center md:gap-6 md:pt-1">
            <div className="flex gap-2">
              <MapPinIcon size={15} weight="fill" />
              <p className="">{company_location}</p>
            </div>
            <div className="flex gap-2">
              <ClockIcon size={15} weight="fill" />
              <p>{job_type}</p>
            </div>
            <div className="flex gap-2">
              <BriefcaseMetalIcon size={15} weight="fill" />
              <p>{work_mode}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-2 pt-2 pb-6">
        <p className="text-end text-xs">Applied at {applied_at.slice(0, 10)}</p>
      </div>

      <div className="bg-foreground text-background absolute top-0 right-0 p-2">
        <p className="text-sm">{status}</p>
      </div>
      <div className="absolute bottom-1 flex min-w-full items-center justify-center gap-2">
        <ClockUserIcon size={20} weight="fill" />
        <p className="text-center text-xs">{created_at.slice(0, 10)}</p>
      </div>
    </div>
  );
};

export default JobCard;
