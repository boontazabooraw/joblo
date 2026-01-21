"use client";

import { useEffect, useState } from "react";
import supabase from "@/lib/supabase-client";
import { PostgrestError } from "@supabase/supabase-js";
import { JobApplication } from "@/types";
import JobCard from "./JobCard";

const MainComponent = () => {
  const [jobApplication, setJobApplication] = useState<JobApplication[]>([]);
  const [error, setError] = useState<PostgrestError | null>(null);

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from("job_application")
        .select("*")
        .order("created_at", { ascending: true });
      if (error) {
        setError(error);
        throw error;
      } else {
        console.log(data);
        setJobApplication(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchApplications();

    //Realtime subscription
    const channel = supabase
      .channel("application-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "job_application",
        },
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        (payload) => {
          fetchApplications();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <main className="relative p-5 lg:ps-22">
      {error ? (
        <>
          <h1>Error loading everything.</h1>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobApplication.map((j) => (
            <JobCard
              key={j.id}
              company_name={j.company_name}
              company_location={j.company_location}
              job_title={j.job_title}
              job_type={j.job_type}
              work_mode={j.work_mode}
              status={j.status}
              applied_at={j.applied_at}
              created_at={j.created_at}
              id={j.id}
              user_id={null}
              company_website={j.company_website}
              job_description={null}
              salary={j.salary}
              currency={null}
              recruiter_email={j.recruiter_email}
              job_posting_url={j.job_posting_url}
              notes={j.notes}
              priority={j.priority}
              updated_at={null}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default MainComponent;
