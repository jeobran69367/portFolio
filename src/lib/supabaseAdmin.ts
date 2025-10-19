import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

// If env vars are missing, return a minimal stub to avoid crashing during build.
let supabaseAdmin: unknown = null
if (!url || !key) {
	// No env provided: leave supabaseAdmin as null so callers can early-return.
	supabaseAdmin = null
} else {
	supabaseAdmin = createClient(url, key)
}

export default supabaseAdmin
export { supabaseAdmin }
