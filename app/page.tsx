import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <main className="bg-[#080b12] text-white min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080b12]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm">F</div>
            <span className="font-semibold text-white">Frontdesk AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#results" className="hover:text-white transition-colors">Results</a>
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <a href="#waitlist" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            Get early access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-xs text-slate-400 mb-8">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              Now accepting early access
            </div>
            <h1 className="text-5xl md:text-6xl font-black leading-[1.05] mb-6">
              More jobs.<br />Better reviews.<br />
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                Zero extra staff.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-md">
              Frontdesk AI installs a 24/7 AI receptionist on your website in minutes. It answers questions, captures leads, and books appointments — while you&apos;re on the job or asleep.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#waitlist" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
                Get early access — free
              </a>
              <a href="#how" className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3 rounded-xl transition-colors">
                See how it works ↓
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-slate-500">
              <span>✓ No code needed</span>
              <span>✓ Live in minutes</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>

          {/* Mock chat */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-10">
              New lead! 🎉
            </div>
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="px-4 py-3 flex items-center gap-2.5 bg-blue-600">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">A</div>
                <div className="text-white">
                  <div className="text-sm font-semibold">Acme HVAC</div>
                  <div className="text-xs opacity-75 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                    Online · Replies instantly
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-4 py-4 space-y-3 h-64">
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm text-slate-800 max-w-[80%] shadow-sm">
                    Hi! I&apos;m here to help with your HVAC needs. Is this a heating or cooling issue?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm max-w-[80%]">
                    My AC stopped working and it&apos;s 95° outside
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm text-slate-800 max-w-[80%] shadow-sm">
                    I&apos;m so sorry — we have same-day emergency slots. Can I get your name and callback number?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm max-w-[80%]">
                    Sarah Johnson, 555-0192
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs text-emerald-700 font-medium">
                    ✓ Lead captured · You&apos;ve been notified · 11:47 PM
                  </div>
                </div>
              </div>
              <div className="bg-white border-t border-slate-200 px-3 py-2.5 flex gap-2 items-center">
                <div className="flex-1 text-sm text-slate-400">Type a message…</div>
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-3 left-6 bg-[#1a1f2e] border border-white/10 rounded-full px-3 py-1.5 text-xs text-slate-300 shadow-lg">
              ⚡ Response time: &lt;2 seconds
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "67%", label: "of calls go unanswered after hours" },
            { n: "78%", label: "of customers buy from the first responder" },
            { n: "3×", label: "more leads captured vs. contact forms" },
            { n: "<2s", label: "average response time, any hour" },
          ].map((s) => (
            <div key={s.n}>
              <div className="text-3xl font-black text-white mb-1">{s.n}</div>
              <div className="text-xs text-slate-500 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Business Impact */}
      <section id="results" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Real results for your business</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Home service businesses see these changes within the first 30 days.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "⭐", title: "Google rating climbs", desc: "Happy customers get a follow-up nudge to leave a review. Your rating goes up. New customers find you first." },
              { icon: "🏆", title: "Look more professional", desc: "A branded AI on your site signals you're established — not a one-truck operation taking calls between jobs." },
              { icon: "💰", title: "Win after-hours jobs", desc: "While competitors' phones ring to voicemail, your bot captures the lead and books the call. You wake up to new work." },
              { icon: "📈", title: "Know what's working", desc: "See every conversation, every lead, every question asked. Stop guessing which marketing is bringing people in." },
            ].map((c) => (
              <div key={c.title} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-colors">
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Up and running in minutes</h2>
            <p className="text-slate-400 text-lg">No developers. No contracts. No learning curve.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "1", title: "We build your bot", desc: "Share your website URL. Our AI reads your site and builds a custom chatbot that knows your services, prices, and hours." },
              { n: "2", title: "You add one line of code", desc: "Copy a single script tag and paste it into your website. Works with any platform — Wix, Squarespace, WordPress, custom." },
              { n: "3", title: "Leads come to you", desc: "Your bot answers questions 24/7, captures contact info, and notifies you instantly when a hot lead is ready to book." },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-xl font-black mx-auto mb-4">{s.n}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Simple, flat pricing</h2>
            <p className="text-slate-400 text-lg">One price. Everything included. Cancel anytime.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {[
              { name: "Starter", price: "$79", desc: "Perfect for trying it out", features: ["1 chatbot", "500 conversations/mo", "Lead capture & notifications", "Email support"], cta: "Get started", highlight: false },
              { name: "Pro", price: "$149", desc: "Best for active businesses", features: ["3 chatbots", "Unlimited conversations", "Lead capture & notifications", "Priority support", "Custom branding"], cta: "Get early access", highlight: true },
              { name: "Agency", price: "$299", desc: "For teams managing clients", features: ["10 chatbots", "Unlimited everything", "White-label ready", "Dedicated onboarding", "Slack support"], cta: "Talk to us", highlight: false },
            ].map((p) => (
              <div key={p.name} className={`rounded-2xl p-6 border ${p.highlight ? "bg-blue-600 border-blue-500 shadow-2xl shadow-blue-500/20 scale-105" : "bg-white/[0.03] border-white/10"}`}>
                <div className="mb-6">
                  <div className="text-sm font-medium text-slate-300 mb-1">{p.name}</div>
                  <div className="text-4xl font-black text-white">{p.price}<span className="text-lg font-normal text-slate-400">/mo</span></div>
                  <div className="text-sm text-slate-400 mt-1">{p.desc}</div>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="text-emerald-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="#waitlist" className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-colors ${p.highlight ? "bg-white text-blue-600 hover:bg-blue-50" : "bg-white/10 hover:bg-white/20 text-white"}`}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 px-6 bg-white/[0.02] border-t border-white/5">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">Get early access</h2>
          <p className="text-slate-400 text-lg mb-8">
            Join the waitlist and lock in 30% off for life. We&apos;re onboarding a limited number of businesses first.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Frontdesk AI. All rights reserved.
      </footer>
    </main>
  );
}
