
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://thrgotgjtykoatpgpenb.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRocmdvdGdqdHlrb2F0cGdwZW5iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDk4MDgyNjgsImV4cCI6MjAyNTM4NDI2OH0.jbX8WWWvnZ5zR3XTMb5feyT50NVtqqZXq2EURPKwO8U'
export const supabase = createClient(supabaseUrl, supabaseKey)
