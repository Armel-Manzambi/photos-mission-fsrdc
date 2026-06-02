import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL ?? "https://dlnstwpprqtxoxmfrokc.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ??
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRsbnN0d3BwcnF0eG94bWZyb2tjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0ODkzODAsImV4cCI6MjA5NDA2NTM4MH0.8FdtvkTBX51huGYCaPXL515hl8asKO4SBDl8RfZtwek";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  db: { schema: "photos_mission" },
  auth: { persistSession: true, autoRefreshToken: true },
});

/** Client public (sans schéma) pour la table profiles dans public */
export const supabasePublic = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true, autoRefreshToken: true },
});
