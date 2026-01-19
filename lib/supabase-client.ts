import { createClient } from "@supabase/supabase-js";
import { JobApplication } from "../types";

const supabaseUrl: string = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey: string = process.env.NEXT_PUBLIC_SUPABASE_KEY!;

const supabase = createClient<JobApplication[]>(supabaseUrl, supabaseKey);

export default supabase;
