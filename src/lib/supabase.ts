import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://aurkrsvvmtzhejyfmdym.supabase.co'
const supabaseAnonKey = 'sb_publishable_FS9EIFt8su_-5l7PpMV0VA_yURyG5op'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)