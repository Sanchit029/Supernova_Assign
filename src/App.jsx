import { Toaster } from 'react-hot-toast'
import WaitlistForm from './components/WaitlistForm'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Toaster position="top-right" />
      <header className="px-6 sm:px-8 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-brand-600 shadow-soft" />
            <span className="font-semibold text-lg tracking-tight">Supanova</span>
          </div>
          <a
            href="#join"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 hover:border-brand-300 bg-white text-gray-700 shadow-soft transition"
          >
            Join Waitlist
          </a>
        </div>
      </header>

      <main className="px-6 sm:px-8">
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center py-8 md:py-16">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-brand-100 text-brand-700">
              New
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              AI-native fintech coming soon
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
              Supanova: The next wave of smart finance
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Be the first to experience a cleaner, faster, smarter way to manage your money. Sign up to get early access.
            </p>
            <div id="join" className="mt-8">
              <WaitlistForm />
            </div>
            <p className="mt-4 text-sm text-gray-500">No spam. Unsubscribe anytime.</p>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-brand-200 blur-2xl opacity-60" />
            <div className="absolute bottom-0 -right-10 h-48 w-48 rounded-full bg-brand-300 blur-2xl opacity-60" />
            <div className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-soft">
              <div className="h-56 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-brand-400" />
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold"><span className="tabular-nums">1.2k</span></div>
                  <div className="text-xs text-gray-500">Early supporters</div>
                </div>
                <div>
                  <div className="text-2xl font-bold"><span className="tabular-nums">98%</span></div>
                  <div className="text-xs text-gray-500">Satisfaction</div>
                </div>
                <div>
                  <div className="text-2xl font-bold"><span className="tabular-nums">24/7</span></div>
                  <div className="text-xs text-gray-500">Smart insights</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-6 sm:px-8 py-10">
        <div className="max-w-6xl mx-auto text-sm text-gray-500">
          © {new Date().getFullYear()} Supanova. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
