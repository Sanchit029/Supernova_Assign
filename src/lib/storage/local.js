const KEY = 'supanova_waitlist'

export const localAdapter = {
  enabled: true,
  async saveEmail(email, meta = {}) {
    const entry = {
      email,
      referral_code: meta.referralCode || null,
      user_agent: meta.userAgent || null,
      referrer: meta.referrer || null,
      source: meta.source || null,
      created_at: new Date().toISOString(),
    }
    try {
      const prev = JSON.parse(localStorage.getItem(KEY) || '[]')
      const next = [...prev, entry]
      localStorage.setItem(KEY, JSON.stringify(next))
      return { ok: true }
    } catch (e) {
      throw e
    }
  },
}
