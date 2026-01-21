"use client";

import { ApplicationDetails, JobApplication } from "@/types";
import React, { useContext, useEffect, useState } from "react";
import { createApplication } from "@/lib/createApplication";
import supabase from "@/lib/supabase-client";
import { Database } from "@/database.types";
import { editApplication } from "@/lib/editApplication";

interface IForm {
  isTriggered: boolean;
  children: React.ReactNode;
  id: number;
  job_title: string;
  company_title: string;
  company_location: string;
  job_type: string;
  status: string;
  applied_at: string;
  workmode: string;
  company_website: string;
  recruiter_email: string;
  job_posting_url: string;
  priority: string;
  notes: string;
}

type JobApplicationUpdate =
  Database["public"]["Tables"]["job_application"]["Row"];

const EditForm = ({
  id,
  isTriggered,
  children,
  job_title,
  company_title,
  company_location,
  job_type,
  status,
  applied_at,
  workmode,
  company_website,
  recruiter_email,
  job_posting_url,
  priority,
  notes,
}: IForm) => {
  const [jobApplication, setJobApplication] = useState<JobApplicationUpdate[]>(
    [],
  );
  const [applicationID, setApplicationID] = useState<number>(0);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from("job_application")
        .select("*")
        .eq("id", id)
        .order("created_at", { ascending: true });
      if (error) {
        throw error;
      } else {
        console.log(data);
        setJobApplication(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const [triggered, setTriggered] = useState(false);
  const [data, setData] = useState<ApplicationDetails>({
    job_title: job_title,
    company_name: company_title,
    company_location: company_location,
    job_type: job_type,
    work_mode: workmode,
    status: status,
    applied_at: applied_at,
    priority: priority,
    company_website: company_website,
    job_description: "",
    salary: "",
    currency: "",
    recruiter_email: recruiter_email,
    job_posting_url: job_posting_url,
    notes: notes,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    try {
      e.preventDefault();
      const res = await editApplication(data, id);
      console.log(`Created...${res}`);
    } catch (error) {
      console.error(`Error: ${error}`);
    }
  };

  return (
    <div
      className={`${!isTriggered ? "hidden" : "flex"} fixed inset-0 z-10 items-center justify-center bg-black/20`}
    >
      <div className="bg-background relative w-[90%] overflow-hidden border px-4 pt-16 pb-4 lg:grid lg:translate-x-8 lg:transform lg:grid-cols-2 lg:gap-2">
        {children}
        <form className="lg:col-span-2 lg:grid-cols-2">
          <div className="necessary-section flex flex-col gap-2">
            <input
              type="text"
              id="jobtitle"
              placeholder="Job Title"
              className="w-full bg-white/80 p-2"
              defaultValue={job_title == null ? "" : job_title}
              onChange={handleChange}
              name="job_title"
            />
            <input
              type="text"
              id="companyname"
              placeholder="Company Name"
              className="w-full bg-white/80 p-2"
              defaultValue={company_title == null ? "" : company_title}
              onChange={handleChange}
              name="company_name"
            />
            <input
              type="text"
              id="companylocation"
              placeholder="Company Location"
              className="w-full bg-white/80 p-2"
              defaultValue={company_location == null ? "" : company_location}
              onChange={handleChange}
              name="company_location"
            />
            <select
              name="jobtype"
              id="jobtype"
              className="border p-2"
              defaultValue={job_type == null ? "Full-time" : job_type}
              onChange={(e) => {
                setData({ ...data, job_type: e.target.value });
              }}
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
            <select
              name="status"
              id="status"
              className="border p-2"
              defaultValue={status == null ? "Applied" : status}
              onChange={(e) => {
                setData({ ...data, status: e.target.value });
              }}
            >
              <option value="Applied">Applied</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Rejected">Rejected</option>
            </select>
            <div className="flex items-center justify-between gap-2 border py-1 ps-2 pe-1">
              <label htmlFor="dateapplied">Date Applied</label>
              <input
                className="border p-1"
                type="date"
                id="dateapplied"
                name="dateapplied"
                defaultValue={applied_at}
                onChange={(e) => {
                  setData({ ...data, applied_at: e.target.value });
                }}
              ></input>
            </div>
            <div className="flex justify-center">
              <input
                type="radio"
                id="onsite"
                value="On-site"
                name="workmode"
                className="accent-foreground/90"
                defaultChecked={workmode === "On-site" ? true : false}
                onChange={(e) =>
                  setData({ ...data, work_mode: e.target.value })
                }
              />
              <label htmlFor="onsite" className="rounded-sm p-1 font-bold">
                On-site
              </label>
              <input
                type="radio"
                id="remote"
                value="Remote"
                name="workmode"
                className="accent-foreground/90"
                defaultChecked={workmode === "Remote" ? true : false}
                onChange={(e) =>
                  setData({ ...data, work_mode: e.target.value })
                }
              />
              <label htmlFor="remote" className="rounded-sm p-1 font-bold">
                Remote
              </label>
            </div>
          </div>
          <div className="necessary-section additionals-section flex flex-col gap-2">
            <input
              type="text"
              id="companywebsite"
              placeholder="Company Website"
              className="w-full bg-white/80 p-2"
              defaultValue={company_website == null ? "" : company_website}
              onChange={handleChange}
              name="company_website"
            />
            <input
              type="email"
              id="recruiteremail"
              placeholder="Recruiter Email"
              className="w-full bg-white/80 p-2"
              defaultValue={recruiter_email == null ? "" : recruiter_email}
              onChange={handleChange}
              name="recruiter_email"
            />
            <input
              type="text"
              id="jobpostingURL"
              placeholder="Job Posting URL"
              className="w-full bg-white/80 p-2"
              defaultValue={job_posting_url == null ? "" : job_posting_url}
              onChange={handleChange}
              name="job_posting_url"
            />
            <select
              name="priority"
              id="priority"
              className="border p-2"
              defaultValue={priority == null ? "Low Priority" : priority}
              onChange={(e) => {
                setData({ ...data, priority: e.target.value });
              }}
            >
              <option value="Low Proiority">Low Priority</option>
              <option value="Medium Priority">Medium Priority</option>
              <option value="High Priority">High Priority</option>
            </select>
            <textarea
              name="notes"
              id="notes"
              className="h-30 bg-white/80 p-2"
              placeholder="Notes"
              defaultValue={notes == null ? "" : notes}
              onChange={(e) => {
                setData({ ...data, notes: e.target.value });
              }}
            />
          </div>
          <button
            onClick={handleSubmit}
            className="text-background h-14 w-full bg-green-600 text-xl font-bold transition-colors duration-200 hover:bg-green-700 lg:col-span-2"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditForm;
