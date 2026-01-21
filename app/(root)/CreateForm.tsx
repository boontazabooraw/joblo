"use client";

import { ApplicationDetails } from "@/types";
import React, { useState } from "react";
import { createApplication } from "@/lib/createApplication";
interface IForm {
  isTriggered: boolean;
  children: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handleCreateForm: any;
}

const CreateForm = ({ isTriggered, children, handleCreateForm }: IForm) => {
  const [formTriggered, setFormTriggered] = useState(isTriggered);
  const [formData, setFormData] = useState<boolean>(false);
  const [data, setData] = useState<ApplicationDetails>({
    job_title: "",
    company_name: "",
    company_location: "",
    job_type: "Full-time",
    work_mode: "",
    status: "Applied",
    applied_at: "",
    priority: "Low Priority",
    company_website: "",
    job_description: "",
    salary: "",
    currency: "",
    recruiter_email: "",
    job_posting_url: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFormTrigger = () => {
    setFormTriggered(false);
    handleCreateForm(formTriggered);
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    try {
      e.preventDefault();
      handleFormTrigger();
      const res = await createApplication(data);

      setData({
        job_title: "",
        company_name: "",
        company_location: "",
        job_type: "Full-time",
        work_mode: "",
        status: "Applied",
        applied_at: "",
        priority: "Low Priority",
        company_website: "",
        job_description: "",
        salary: "",
        currency: "",
        recruiter_email: "",
        job_posting_url: "",
        notes: "",
      });
    } catch (error) {
      console.error(`Error: ${error}`);
    }
  };

  return (
    <>
      {isTriggered && (
        <div
          className={`fixed inset-0 z-10 flex items-center justify-center bg-black/20`}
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
                  value={data.job_title}
                  onChange={handleChange}
                  name="job_title"
                />
                <input
                  type="text"
                  id="companyname"
                  placeholder="Company Name"
                  className="w-full bg-white/80 p-2"
                  value={data.company_name}
                  onChange={handleChange}
                  name="company_name"
                />
                <input
                  type="text"
                  id="companylocation"
                  placeholder="Company Location"
                  className="w-full bg-white/80 p-2"
                  value={data.company_location}
                  onChange={handleChange}
                  name="company_location"
                />
                <select
                  name="jobtype"
                  id="jobtype"
                  className="border p-2"
                  value={data.job_type}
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
                  value={data.status}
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
                  value={data.company_website}
                  onChange={handleChange}
                  name="company_website"
                />
                <input
                  type="email"
                  id="recruiteremail"
                  placeholder="Recruiter Email"
                  className="w-full bg-white/80 p-2"
                  value={data.recruiter_email}
                  onChange={handleChange}
                  name="recruiter_email"
                />
                <input
                  type="text"
                  id="jobpostingURL"
                  placeholder="Job Posting URL"
                  className="w-full bg-white/80 p-2"
                  value={data.job_posting_url}
                  onChange={handleChange}
                  name="job_posting_url"
                />
                <select
                  name="priority"
                  id="priority"
                  className="border p-2"
                  value={data.priority}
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
                  value={data.notes}
                  onChange={(e) => {
                    setData({ ...data, notes: e.target.value });
                  }}
                />
              </div>
              <button
                type="submit"
                onClick={handleSubmit}
                className="text-background h-14 w-full bg-green-600 text-xl font-bold transition-colors duration-200 hover:bg-green-700 lg:col-span-2"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default CreateForm;
