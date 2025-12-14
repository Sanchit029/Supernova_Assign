import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const enabled = Boolean(url && anonKey)

let client = null
if (enabled) {
  client = createClient(url, anonKey)
}

export const supabaseAdapter = {
  enabled,
  async saveEmail(email, meta = {}) {
    if (!enabled) throw new Error('Supabase is not configured')
    const payload = {
      email,
      referral_code: meta.referralCode || null,
      user_agent: meta.userAgent || null,
      referrer: meta.referrer || null,
      source: meta.source || null,
    }
    const { error } = await client.from('waitlist').insert(payload)
    if (error) throw error
    return { ok: true }
  },
}
