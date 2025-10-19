import { createClient } from '@supabase/supabase-js'
// Use ESM import for dotenv in case Node runs this file as module
import 'dotenv/config'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function run() {
  const profile = {
    full_name: 'Jean Doe',
    headline: 'Développeur Fullstack',
    bio: 'Passionné par le web moderne'
  }

  const { data: p, error: e } = await supabase.from('profiles').insert(profile).select().single()
  if (e) return console.error('Error inserting profile:', e)
  console.log('Inserted profile', p)

  const exp = {
    profile_id: p.id,
    title: 'Développeur Fullstack',
    company: 'Entreprise A',
    start_date: '2022-01-01',
    end_date: '2024-05-01',
    description: 'Développement d\'applications Next.js et Supabase'
  }

  const { data: ex, error: exErr } = await supabase.from('experiences').insert(exp).select().single()
  if (exErr) return console.error('Error inserting experience:', exErr)
  console.log('Inserted experience', ex)
}

run().catch(console.error)
