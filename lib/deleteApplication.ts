import supabase from "./supabase-client";

export const deleteApplication = async (id: number) => {
  const { data, error } = await supabase
    .from("job_application")
    .delete()
    .eq("id", id);

  if (error) throw new Error(`${error.message} : ${error.cause}`);
  return data;
};
