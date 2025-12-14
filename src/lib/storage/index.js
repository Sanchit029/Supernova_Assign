import { supabaseAdapter } from './supabase'
import { localAdapter } from './local'

// Chooses Supabase if configured, fallback to LocalStorage.
const adapter = supabaseAdapter.enabled ? supabaseAdapter : localAdapter

export const storage = {
  saveEmail: (email, meta) => adapter.saveEmail(email, meta),
}
