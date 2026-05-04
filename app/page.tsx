export default function Page() {
  const faqs = [
    {
      q: 'How does the optimizer find the best meeting time?',
      a: 'It maps each team member\'s timezone and working hours, then scores every 30-minute slot by overlap quality and disruption cost — surfacing the top windows instantly.',
    },
    {
      q: 'Which calendar services are supported?',
      a: 'Google Calendar and Microsoft Outlook via OAuth. Busy/free data is fetched in real time so suggestions always reflect current availability.',
    },
    {
      q: 'Can I cancel my subscription at any time?',
      a: 'Yes. Cancel from your billing portal with one click. You keep access until the end of the current billing period — no questions asked.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Remote Team Coordination
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find optimal meeting times{' '}
          <span className="text-[#58a6ff]">across global teams</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          MeetSync analyzes timezones, work preferences, and live calendar availability to suggest meeting windows that minimize disruption for everyone.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start for $8 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required for 7-day trial. Cancel anytime.</p>
      </section>

      {/* Feature pills */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: '🌍', title: 'Timezone Mapping', desc: 'Auto-detect and visualize every team member\'s local time.' },
            { icon: '📅', title: 'Calendar Sync', desc: 'Pull live busy/free data from Google & Outlook.' },
            { icon: '⚡', title: 'Smart Scoring', desc: 'Rank slots by overlap quality and disruption cost.' },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="rounded-2xl border border-[#58a6ff] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$8</p>
          <p className="text-sm text-[#8b949e] mb-6">per month, per workspace</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              'Unlimited team members',
              'Google & Outlook calendar sync',
              'Smart meeting time scoring',
              'Slack & email notifications',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-5">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} MeetSync. All rights reserved.
      </footer>
    </main>
  )
}
