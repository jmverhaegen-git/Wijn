// SUPABASE CONFIG

const SUPABASE_URL =
  "https://mllirjvdzndtgglcjqyw.supabase.co"

const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sbGlyanZkem5kdGdnbGNqcXl3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NDIzMjAsImV4cCI6MjA5MDUxODMyMH0.R4sRkoCU0jh5_LOpqWdpvEoPr_RURWIcZGDxDBs2QAk"

const supabase =
  window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  )