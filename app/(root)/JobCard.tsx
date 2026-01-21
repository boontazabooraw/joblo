"use client";

import { JobApplication } from "@/types";
import {
  BriefcaseMetalIcon,
  ClockIcon,
  ClockUserIcon,
  CursorClickIcon,
  MapPinIcon,
  PencilSimpleIcon,
  TrashIcon,
  XSquareIcon,
} from "@phosphor-icons/react";
import { deleteApplication } from "@/lib/deleteApplication";
import { useState } from "react";
import EditForm from "./EditForm";
import { setTimeout } from "node:timers/promises";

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
  company_website,
  recruiter_email,
  job_posting_url,
  priority,
  notes,
}: JobApplication) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isDelete, setDelete] = useState(false);

  const handleDelete = async (id: number) => {
    try {
      const res = await deleteApplication(id);
      console.log(`Application gone...`);
    } catch (error) {
      console.error(`Error: ${error}`);
    }
  };

  return (
    <div
      key={id}
      className={`${isDelete && "opacity-0"}job-card border-foreground/50 relative rounded-t-sm border shadow-md transition-all duration-300`}
    >
      <div className="absolute z-30">
        <EditForm
          isTriggered={isEditing}
          id={id}
          job_title={job_title}
          company_title={company_name}
          company_location={company_location}
          job_type={job_type}
          status={status}
          applied_at={applied_at}
          workmode={work_mode}
          company_website={company_website}
          recruiter_email={recruiter_email}
          job_posting_url={job_posting_url}
          priority={priority}
          notes={notes}
        >
          <div className="bg-foreground text-background absolute top-0 left-0 flex w-full items-center justify-between p-2">
            <h1 className="px-2 tracking-widest">
              Edit/Update job application
            </h1>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-red-600 transition-colors duration-200 hover:text-red-700"
            >
              <XSquareIcon size={32} weight="fill" className="" />
            </button>
          </div>
        </EditForm>
      </div>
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
        <button
          className="action-edit rounded-lg"
          onClick={() => setIsEditing(true)}
        >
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
