import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Service role key is used here so the API route can write data.
// This file is server-only — never import it in client components.
export const supabase = createClient(supabaseUrl, supabaseKey)
