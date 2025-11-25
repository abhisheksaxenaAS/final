// src/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Replace with your actual Supabase project URL and anon key
const supabaseUrl = 'https://uqxdzrutigkbxasyiqhg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVxeGR6cnV0aWdrYnhhc3lpcWhnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA0NjcyNzQsImV4cCI6MjA3NjA0MzI3NH0.OCzY3lwfryxuxNr-M0YsfkV0SKZQ12PtVULWzpHvwLY';

export const supabase = createClient(supabaseUrl, supabaseKey);
