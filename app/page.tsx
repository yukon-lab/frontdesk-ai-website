import { WaitlistForm } from "@/components/WaitlistForm";

export default function Home() {
  return (
    <main className="bg-[#080b12] text-white min-h-screen">

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080b12]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm text-white">F</div>
            <span className="font-semibold text-white">Frontdesk AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <a href="#waitlist" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
            Join waitlist — free
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 pt-24 pb-8">
        <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-black leading-[1.05] mb-6">
              The chatbot that<br />
              <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                actually captures leads.
              </span>
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed mb-4 max-w-md">
              Most chatbots just answer questions. Frontdesk AI learns your business from your website, then works 24/7 to turn visitors into real leads — with names, numbers, and context — delivered straight to you.
            </p>
            <p className="text-sm text-slate-500 mb-6 max-w-md">
              Built for home service businesses: HVAC, plumbing, roofing, solar, electrical, and more.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#waitlist" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-blue-600/25">
                Join waitlist — free
              </a>
              <a href="#how" className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-6 py-3 rounded-xl transition-colors">
                See how it works ↓
              </a>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-slate-500">
              <span>✓ Learns from your website</span>
              <span>✓ One script tag</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>

          {/* Mock chat */}
          <div className="relative flex justify-center">
            <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg z-10">
              New lead! 🎉
            </div>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden w-[380px]">
              <div className="px-4 py-4 flex items-center gap-3 bg-blue-600">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold border-2 border-white/30">A</div>
                <div className="text-white flex-1">
                  <div className="text-sm font-bold">Acme HVAC</div>
                  <div className="text-xs opacity-85 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                    Online · Replies instantly
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-4 py-4 space-y-3 h-[400px] overflow-hidden">
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm text-slate-800 max-w-[80%] shadow-sm">
                    Hi! I&apos;m here to help with your HVAC needs. What can I do for you today?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 text-sm max-w-[80%]">
                    My AC stopped working and it&apos;s 95° outside
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-sm text-slate-800 max-w-[80%] shadow-sm">
                    I&apos;m so sorry — we have same-day emergency slots available. Can I get your name and a good callback number?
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

      {/* Differentiators */}
      <section className="py-16 px-6 ">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs text-slate-600 uppercase tracking-widest mb-10">What makes us different</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🧠", title: "Learns your business", desc: "We read your website and build a bot that actually knows your services, service areas, hours, and pricing — not a generic script." },
              { icon: "📋", title: "Captures real leads", desc: "When someone's ready, it collects their name, number, and what they need — and notifies you instantly. No lead slips through." },
              { icon: "⚡", title: "One script tag", desc: "Paste one line of code into any website. Works on Wix, Squarespace, WordPress, or custom-built sites. No developer needed." },
            ].map((d) => (
              <div key={d.title} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-200">
                <div className="text-3xl mb-4">{d.icon}</div>
                <h3 className="font-bold text-white mb-2">{d.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Up and running in minutes</h2>
            <p className="text-slate-400 text-lg">No developers. No contracts. No learning curve.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { n: "1", title: "Share your website", desc: "Give us your URL. Our AI reads your site and builds a chatbot that knows exactly what your business does and how to talk about it." },
              { n: "2", title: "Paste one script tag", desc: "Copy a single line of code and drop it into your website. Works on any platform — Wix, Squarespace, WordPress, or custom." },
              { n: "3", title: "Get leads while you work", desc: "Your bot answers questions and captures contact info 24/7. You get notified the moment a lead comes in, with everything you need to follow up." },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-xl font-black mx-auto mb-4">{s.n}</div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-blue-600/10 border border-blue-500/20 rounded-2xl px-6 py-4 text-center text-sm text-blue-300">
            🔜 <strong>Coming soon:</strong> Train your bot from your social media profiles and Google Business page too.
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-4">
            <h2 className="text-4xl font-black mb-4">Simple, flat pricing</h2>
            <p className="text-slate-400 text-lg">No setup fees. No long-term contracts. Cancel anytime.</p>
          </div>
          <p className="text-center text-sm text-blue-400 mb-12">🎉 Early access members lock in 30% off forever</p>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {[
              { name: "Starter", price: "$75", oldPrice: null, desc: "For one business", features: ["1 chatbot", "Trained from your website", "Lead capture & instant notifications", "Custom brand color", "Email support"], cta: "Join waitlist free", highlight: false },
              { name: "Pro", price: "$100", oldPrice: "$125", desc: "Best for active businesses", features: ["3 chatbots", "Everything in Starter", "Custom branding — no Frontdesk AI badge", "Monthly leads & conversation report", "Priority support"], cta: "Join waitlist free", highlight: true },
              { name: "Done For You", price: "$200", oldPrice: null, desc: "We set everything up for you", features: ["5 chatbots fully configured", "Website redesign included", "We train the bot on your business", "Everything in Pro", "Priority support"], cta: "Contact us", highlight: false },
            ].map((p) => (
              <div key={p.name} className={`rounded-2xl p-6 border transition-all duration-200 ${p.highlight ? "bg-blue-600 border-blue-500 shadow-2xl shadow-blue-500/20 scale-105" : "bg-white/[0.03] border-white/10 hover:border-white/20 hover:-translate-y-0.5"}`}>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="text-sm font-medium text-slate-300">{p.name}</div>
                    {p.highlight && <span className="text-xs font-bold bg-white/20 text-white px-2 py-0.5 rounded-full">Most popular</span>}
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="text-4xl font-black text-white">{p.price}<span className="text-lg font-normal text-slate-400">/mo</span></div>
                    {p.oldPrice && <div className="text-lg text-slate-400 line-through mb-1">{p.oldPrice}</div>}
                  </div>
                  {p.oldPrice && <div className="text-xs text-emerald-400 font-medium mt-1">Early access discount — save $25/mo</div>}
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

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Common questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "How does it learn my business?", a: "We scan your website — your services, service areas, hours, pricing cues, and FAQs — and use that to train a chatbot that sounds like it actually works for you. No generic scripts." },
              { q: "What if the AI doesn't know the answer?", a: "It tells the visitor it will pass the question along to the team, then captures their contact info so you can follow up. You never lose the lead." },
              { q: "What if a customer wants to speak to a human?", a: "The bot recognizes that request, collects their info, and flags it for you. It never frustrates customers or pretends to be something it's not." },
              { q: "Will it work on my Wix / Squarespace / WordPress site?", a: "Yes. It's a single script tag. If your site can run JavaScript, it works — no plugins, no developer required." },
              { q: "Is my customers' data safe?", a: "Yes. All data is encrypted in transit and at rest. We never sell or share your data." },
            ].map((faq) => (
              <details key={faq.q} className="group bg-white/[0.03] border border-white/10 rounded-2xl p-5 cursor-pointer hover:border-white/20 transition-colors">
                <summary className="font-semibold text-white list-none flex items-center justify-between gap-4">
                  {faq.q}
                  <span className="text-slate-500 group-open:rotate-45 transition-transform duration-200 text-xl flex-shrink-0">+</span>
                </summary>
                <p className="text-slate-400 text-sm leading-relaxed mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-24 px-6">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="text-4xl font-black mb-4">Get early access</h2>
          <p className="text-slate-400 text-lg mb-2">Free to join. Lock in 30% off for life before public launch.</p>
          <p className="text-sm text-slate-600 mb-8">No credit card required.</p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 ">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white">F</div>
              <span className="font-semibold text-white">Frontdesk AI</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <a href="mailto:hello@frontdeskAI.com" className="hover:text-white transition-colors">Contact</a>
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 text-center text-xs text-slate-600">
            © {new Date().getFullYear()} Frontdesk AI. All rights reserved.
          </div>
        </div>
      </footer>

    </main>
  );
}
