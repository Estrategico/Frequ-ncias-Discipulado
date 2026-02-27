import { createClient } from '@supabase/supabase-app'

const supabaseUrl = 'https://owkmlnxaimhpjcxszqrc.supabase.co'
const supabaseKey = 'sb_publishable_QafMTuzpE7a0GkGJZf3MaA_J2G2Svtk'

export const supabase = createClient(supabaseUrl, supabaseKey)