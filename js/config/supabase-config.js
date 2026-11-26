
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Supabase project credentials
const SUPABASE_URL = "https://rpceiqsfvblemyaxfrrc.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_e-OFY6oLb6o4YxKMU_WPEQ_PejdF9O4";

// Create Supabase client
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
