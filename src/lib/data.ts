import supabaseAdmin from './supabaseAdmin'
import { supabase } from './supabaseClient'

export async function getProjects() {
  // optional: allow filtering by profile_id in the future
  if (!supabaseAdmin) return []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const client = supabaseAdmin as unknown as { from: (table: string) => any }
  const queryBuilder = client.from('projects').select('*')
  // .order might not exist on non-supabase clients; attempt if available
  const runner = typeof queryBuilder.order === 'function' ? queryBuilder.order('created_at', { ascending: false }) : queryBuilder
  const { data, error } = await runner
  if (error) return []
  return data
}

export async function getProjectById(id: string) {
  if (!supabaseAdmin) return null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const client = supabaseAdmin as unknown as { from: (table: string) => any }
  const { data, error } = await client.from('projects').select('*').eq('id', id).single()
  if (error) return null
  return data
}

export async function getProfile() {
  // Return the first profile and include related child records (projects, experiences, certifications)
  const profileSelect = '*, projects(*), experiences(*), certifications(*)'

  // Try admin client first (service role) for unrestricted access
  if (supabaseAdmin) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const client = supabaseAdmin as unknown as { from: (table: string) => any }
    const { data, error } = await client.from('profiles').select(profileSelect).limit(1).single()
    if (error) return null
    return data
  }

  // Fallback to public anon client; nested selects may work depending on RLS/permissions.
  try {
    const { data, error } = await supabase.from('profiles').select(profileSelect).limit(1).single()
    if (error) return null
    return data
  } catch {
    return null
  }
}
