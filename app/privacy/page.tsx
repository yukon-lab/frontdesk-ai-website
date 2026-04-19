export default function PrivacyPolicy() {
  return (
    <main className="bg-[#080b12] text-white min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080b12]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm text-white">F</div>
            <span className="font-semibold text-white">Frontdesk AI</span>
          </a>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl font-black mb-2">Privacy Policy</h1>
        <p className="text-slate-500 text-sm mb-12">Last updated: April 19, 2026</p>

        <div className="space-y-10 text-slate-300 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-white mb-3">1. Who We Are</h2>
            <p>Frontdesk AI (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) provides an AI chatbot service that home service businesses embed on their websites to capture leads and answer visitor questions. Our service is operated by Yukon (contact: hello@frontdeskAI.com).</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">2. Information We Collect</h2>
            <p className="mb-3">We collect information in two contexts:</p>
            <p className="font-semibold text-white mb-1">From business owners (our customers):</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400 mb-4">
              <li>Name, email address, and business type when you join our waitlist</li>
              <li>Website URL when you create a chatbot</li>
              <li>Billing information (processed by our payment provider — we do not store card details)</li>
            </ul>
            <p className="font-semibold text-white mb-1">From website visitors (end users of our customers&apos; chatbots):</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400">
              <li>Name, email address, and phone number — only when a visitor voluntarily provides them during a chat conversation</li>
              <li>The content of chat conversations with the bot</li>
              <li>Session identifiers stored in sessionStorage (cleared when the browser tab closes)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li>To provide and operate the Frontdesk AI service</li>
              <li>To deliver captured lead information to the business that owns the chatbot</li>
              <li>To process chat messages through Google&apos;s Gemini AI in order to generate responses</li>
              <li>To send notifications to business owners when a new lead is captured</li>
              <li>To communicate with you about your account or our service</li>
              <li>To improve the performance and quality of our service</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">4. Third-Party Services</h2>
            <p className="mb-3">We use the following third-party services to operate Frontdesk AI:</p>
            <ul className="list-disc list-inside space-y-2 text-slate-400">
              <li><strong className="text-white">Google Gemini AI</strong> — Chat messages are sent to Google&apos;s Gemini API to generate responses. Google&apos;s privacy policy applies to this processing.</li>
              <li><strong className="text-white">Supabase</strong> — We store bot configurations, conversations, and lead data in Supabase&apos;s hosted database. Data is stored in the US East region.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">5. Data Sharing</h2>
            <p>We do not sell, rent, or share personal information with third parties for marketing purposes. Lead data collected through a chatbot is shared only with the business owner who operates that chatbot. We may share data as required by law or to protect our legal rights.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">6. Data Retention</h2>
            <p>We retain conversation and lead data for as long as a business account is active. Business owners may request deletion of their data at any time by contacting us at hello@frontdeskAI.com. We will delete data within 30 days of a valid request.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">7. Security</h2>
            <p>All data is encrypted in transit using TLS and encrypted at rest in our database. We take reasonable measures to protect your information, but no method of transmission over the internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">8. Your Rights</h2>
            <p>Depending on your location, you may have the right to access, correct, or delete your personal information. To make a request, contact us at hello@frontdeskAI.com.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">9. Cookies and Storage</h2>
            <p>Our chatbot widget uses browser sessionStorage (not cookies) to maintain a conversation session. This data is automatically cleared when the browser tab is closed. We do not use tracking cookies or advertising cookies.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">10. Changes to This Policy</h2>
            <p>We may update this policy from time to time. We will notify active customers of material changes via email. Continued use of the service after changes constitutes acceptance of the updated policy.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">11. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:hello@frontdeskAI.com" className="text-blue-400 hover:underline">hello@frontdeskAI.com</a>.</p>
          </section>

        </div>
      </div>
    </main>
  );
}
