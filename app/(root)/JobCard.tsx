"use client";

import { JobApplication } from "@/lib/types";
import {
  BriefcaseMetalIcon,
  ClockIcon,
  ClockUserIcon,
  CursorClickIcon,
  MapPinIcon,
  PencilSimpleIcon,
  TrashIcon,
} from "@phosphor-icons/react";
import Menu from "./Menu";
import { deleteApplication } from "@/lib/deleteApplication";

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
  const handleDelete = async (id: number) => {
    try {
      const res = await deleteApplication(id);
      console.log(`Application gone... ${res}`);
    } catch (error) {
      console.error(`Error: ${error}`);
    }
  };

  return (
    <div
      key={id}
      className="job-card border-foreground/50 relative rounded-t-sm border shadow-md"
    >
      <div className="card-title">
        <h1 className="job-title px-2 pt-2 text-2xl font-bold tracking-tight">
          {job_title}
        </h1>
        <div className="company-info flex flex-col justify-between px-2 pb-8 md:pb-8">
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

      <div className="action-buttons absolute top-0 right-0 flex gap-1 p-2">
        <button className="action-edit rounded-lg">
          <PencilSimpleIcon size={32} weight="duotone" />
        </button>
        <button
          className="action-delete rounded-lg"
          onClick={() => handleDelete(id)}
        >
          <TrashIcon size={32} weight="duotone" />
        </button>
      </div>
      <div className="bg-foreground text-background absolute bottom-0 flex min-h-6 min-w-full items-center justify-center gap-5">
        <div className="flex items-center gap-1">
          <CursorClickIcon size={18} />
          <p className="text-end text-xs">{applied_at.slice(0, 10)}</p>
        </div>
        <div className="flex items-center gap-1">
          <ClockUserIcon size={18} weight="fill" />
          <p className="text-center text-xs">{created_at.slice(0, 10)}</p>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
