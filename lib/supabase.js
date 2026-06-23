import { createClient } from "@supabase/supabase-js";

// Forcefully strip out any trailing hidden characters like \r or \n
const SUPABASE_URL = "https://psegcrgxdviazbcpbtof.supabase.co".trim();
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzZWdjcmd4ZHZpYXpiY3BidG9mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxOTM4NjIsImV4cCI6MjA5Nzc2OTg2Mn0.4KTIKrRDSnIpSHj5uxaVyI9hqGnL4Ido2Mo0UheDqYY".trim();

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
