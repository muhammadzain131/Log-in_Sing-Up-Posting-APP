// supabase.js
// Replace the URL and KEY below with your Supabase project's values
// Usage: import { supabase } from "./supabase.js";

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const supabase = createClient(
  "https://ysjeexnabtcncghbchdp.supabase.co", // <-- REPLACE
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlzamVleG5hYnRjbmNnaGJjaGRwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2OTM0MjUsImV4cCI6MjA3NTI2OTQyNX0.U7jS8tcKiSpATFBKkCEZ_iGelFcLuINpYc-_r8ypb3s"                         // <-- REPLACE
);
