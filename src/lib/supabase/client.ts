import { createClient } from '@supabase/supabase-js'

function getValidUrl(val: string | undefined): string {
  if (!val) return 'https://placeholder.supabase.co'
  try { new URL(val); return val } catch { return 'https://placeholder.supabase.co' }
}

const supabaseUrl = getValidUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key-00000000000000000000000000000000000000000000000000000000000000000000000000'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
