import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cligizalsnqenyuqzurh.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNsaWdpemFsc25xZW55dXF6dXJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxMTI3OTEsImV4cCI6MjA4MDY4ODc5MX0.ZDaUDt-APsPL_ZLPoX9tzH6tCT7e6BFY_CrlzDMuyRo'
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase