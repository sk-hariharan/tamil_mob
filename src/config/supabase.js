import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://gdmsbtvoglciojbbxfay.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdkbXNidHZvZ2xjaW9qYmJ4ZmF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg3NjEwNjgsImV4cCI6MjEwNDMzNzA2OH0.l2pAhjvPpBwUIz1IQA2oJq0bckhwCLrpbOus04J_6WE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

