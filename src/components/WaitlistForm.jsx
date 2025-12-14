import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import confetti from 'canvas-confetti'
import { storage } from '../lib/storage'

const emailRegex = /^(?:[a-zA-Z0-9_'^&\-])+(?:\.(?:[a-zA-Z0-9_'^&\-])+)*@(?:[a-zA-Z0-9\-]+\.)+[a-zA-Z]{2,}$/

function randomReferral() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)]
  return out
}

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [refCode, setRefCode] = useState('')

  const valid = useMemo(() => emailRegex.test(email.trim()), [email])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!valid) {
      toast.error('Please enter a valid email')
      return
    }
    setLoading(true)
    const referralCode = randomReferral()
    try {
      await storage.saveEmail(email.trim(), {
        referralCode,
        userAgent: navigator?.userAgent,
        referrer: document?.referrer,
        source: 'waitlist-landing',
      })
      setRefCode(referralCode)
      fireConfetti()
      setDone(true)
      toast.success('You\'re on the list!')
    } catch (err) {
      console.error(err)
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function fireConfetti() {
    const duration = 1200
    const end = Date.now() + duration
    const colors = ['#4d7cff', '#2f5cf5', '#2246c7']
    ;(function frame() {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors })
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    })()
  }

  function shareLink() {
    const url = `${window.location.origin}?ref=${refCode}`
    if (navigator.share) {
      navigator.share({ title: 'Join Supanova', text: 'Join Supanova waitlist with my referral!', url })
        .catch(() => {})
    } else {
      navigator.clipboard?.writeText(url)
      toast.success('Referral link copied')
    }
  }

  if (done) {
    return (
      <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="h-8 w-8 rounded-lg bg-brand-600" />
          <div>
            <p className="font-semibold">Thanks for joining Supanova ✨</p>
            <p className="text-sm text-gray-600 mt-1">
              We\'ll email you early access soon. Your referral code is
              <span className="font-mono font-semibold ml-1 px-1.5 py-0.5 bg-white border border-brand-200 rounded">{refCode}</span>
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button onClick={shareLink} className="text-sm inline-flex items-center px-3 py-1.5 rounded-lg border border-brand-300 text-brand-700 bg-white hover:bg-brand-50">
                Share referral link
              </button>
              <button onClick={() => navigator.clipboard?.writeText(`${window.location.origin}?ref=${refCode}`)} className="text-sm inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-300 text-gray-700 bg-white hover:bg-gray-50">
                Copy link
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <label htmlFor="email" className="sr-only">Email</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
        />
      </div>
      <button
        type="submit"
        disabled={loading || !valid}
        className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white shadow-soft hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Joining…' : 'Join the Waitlist'}
      </button>
    </form>
  )
}
