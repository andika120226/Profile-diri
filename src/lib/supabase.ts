import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Helper client Supabase: otomatis aktif jika variabel .env.local sudah diisi
export const supabase =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes("your-project-id")
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
