"use client";

import { useEffect } from "react";
import supabase from "@/lib/supabase-client";

const MainComponent = () => {
  const fetchApplications = async () => {
    const response = await supabase
      .from("job_application")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(1);

    console.log(response.data);
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <div>
      <h2>12</h2>
    </div>
  );
};

export default MainComponent;
