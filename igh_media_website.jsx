export default function IGHMediaWebsite() {
  const offers = [
    {
      title: 'Do It Alone',
      subtitle: 'Learn the system',
      desc: 'A guided education path for business owners who want to understand content, strategy, and posting without guessing.',
      bullets: ['Training + frameworks', 'Templates + strategy', 'Community-ready offer'],
      cta: 'Start Learning',
    },
    {
      title: 'Do It Together',
      subtitle: '1:1 expert guidance',
      desc: 'Get direct support, feedback, and strategy help while still staying involved in your brand’s growth.',
      bullets: ['Strategy sessions', 'Content direction', 'Accountability + expert support'],
      cta: 'Book Guidance',
      featured: true,
    },
    {
      title: 'Hire the Expert',
      subtitle: 'Done-for-you management',
      desc: 'Hand off your social media to IGH MEDIA and get a structured system built to grow trust, visibility, and demand.',
      bullets: ['Content planning', 'Brand positioning', 'Execution + optimization'],
      cta: 'Apply Now',
    },
  ];

  const results = [
    { stat: '3 Paths', label: 'for business owners to grow with the right level of support' },
    { stat: 'Clear System', label: 'strategy, content, execution, and education under one brand' },
    { stat: 'Built to Convert', label: 'designed to turn visitors into booked calls and leads' },
  ];

  const faqs = [
    {
      q: 'Who is IGH MEDIA for?',
      a: 'IGH MEDIA is built for business owners who either want expert social media management or want to learn how to run social media more effectively for their own brand.',
    },
    {
      q: 'What is the difference between the three offers?',
      a: 'Do It Alone teaches the system. Do It Together gives you 1:1 guidance. Hire the Expert is our done-for-you management service.',
    },
    {
      q: 'Do you work with local businesses only?',
      a: 'No. IGH MEDIA can support both local and non-local brands depending on the service and business fit.',
    },
    {
      q: 'How do I know which option is right for me?',
      a: 'If you want to stay hands-on, choose Do It Alone or Do It Together. If you want to save time and hand it off, Hire the Expert is your best fit.',
    },
    {
      q: 'How do I get started?',
      a: 'Start by booking a strategy call so we can look at your goals, current social presence, and recommend the best path forward.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-black selection:text-white">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="text-lg font-black tracking-[0.25em]">
            IGH <span className="text-teal-500">MEDIA</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex text-sm font-medium text-neutral-700">
            <a href="#offers" className="transition hover:text-teal-500">Offers</a>
            <a href="#process" className="transition hover:text-teal-500">Process</a>
            <a href="#results" className="transition hover:text-teal-500">Results</a>
            <a href="#about" className="transition hover:text-teal-500">About</a>
            <a href="#faq" className="transition hover:text-teal-500">FAQ</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500"
          >
            Book a Call
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,20,20,0.06),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(20,20,20,0.05),transparent_30%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-18 sm:px-6 md:grid-cols-2 md:items-center md:py-24 lg:px-8 lg:py-28">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border border-teal-500/20 bg-teal-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
                Social media growth for business owners
              </div>
              <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Turn your social media into a <span className="text-teal-500">growth system.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
                Whether you want to learn it, build it with expert support, or hand it off completely,
                IGH MEDIA helps business owners grow with a clear strategy that converts attention into action.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-500"
                >
                  Book a Strategy Call
                </a>
                <a
                  href="#offers"
                  className="inline-flex items-center justify-center rounded-full border border-black/15 px-6 py-3 text-sm font-semibold text-black transition hover:border-teal-500 hover:text-teal-500"
                >
                  Explore the 3 Offers
                </a>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
                {results.map((item) => (
                  <div key={item.stat} className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                    <div className="text-xl font-black">{item.stat}</div>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-black/10 bg-neutral-950 p-5 text-white shadow-2xl">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-white/60">Best-fit path</p>
                      <h2 className="mt-2 text-2xl font-black">Choose how you grow</h2>
                    </div>
                    <div className="rounded-full border border-teal-500/40 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-400">
                      IGH SYSTEM
                    </div>
                  </div>
                  <div className="mt-6 space-y-4">
                    {offers.map((offer) => (
                      <div
                        key={offer.title}
                        className={`rounded-2xl border p-4 ${offer.featured ? 'border-teal-500/60 bg-white text-black' : 'border-white/10 bg-white/5 text-white'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold">{offer.title}</h3>
                            <p className={`mt-1 text-sm ${offer.featured ? 'text-neutral-600' : 'text-white/70'}`}>{offer.subtitle}</p>
                          </div>
                          {offer.featured && (
                            <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-black">
                              Most Popular
                            </span>
                          )}
                        </div>
                        <p className={`mt-3 text-sm leading-6 ${offer.featured ? 'text-neutral-700' : 'text-white/75'}`}>
                          {offer.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="offers" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">Three ways to work with us</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Choose the support level that fits your business.</h2>
            <p className="mt-4 text-base leading-7 text-neutral-600">
              IGH MEDIA is built for owners who need more than random posting. Pick the path that matches your time, skill level, and growth goals.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {offers.map((offer) => (
              <div
                key={offer.title}
                className={`rounded-[2rem] border p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${offer.featured ? 'border-teal-500 bg-black text-white' : 'border-black/10 bg-white text-black'}`}
              >
                <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${offer.featured ? 'text-teal-400' : 'text-neutral-500'}`}>
                  {offer.subtitle}
                </p>
                <h3 className="mt-4 text-2xl font-black">{offer.title}</h3>
                <p className={`mt-4 text-sm leading-7 ${offer.featured ? 'text-white/80' : 'text-neutral-600'}`}>
                  {offer.desc}
                </p>
                <ul className="mt-6 space-y-3">
                  {offer.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm">
                      <span className={`mt-1 h-2.5 w-2.5 rounded-full ${offer.featured ? 'bg-teal-400' : 'bg-teal-500'}`} />
                      <span className={offer.featured ? 'text-white/90' : 'text-neutral-700'}>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex rounded-full px-5 py-3 text-sm font-semibold transition ${offer.featured ? 'bg-teal-500 text-black hover:bg-teal-400' : 'bg-black text-white hover:bg-teal-500'}`}
                >
                  {offer.cta}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-black/10 bg-neutral-50">
          <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">Why businesses get stuck</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Most brands don’t need more content. They need a better system.</h2>
                <div className="mt-6 space-y-5 text-base leading-7 text-neutral-600">
                  <p>
                    Inconsistent posting, weak messaging, and unclear direction make social media feel exhausting. Business owners often know they should be showing up online, but they are missing the structure to do it with confidence.
                  </p>
                  <p>
                    IGH MEDIA helps simplify that. We build a clear path around strategy, positioning, content direction, and execution so your brand can grow with purpose instead of guesswork.
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                {[
                  'No clear posting strategy',
                  'Content feels random and inconsistent',
                  'Social media takes too much time',
                  'Low engagement with no direction',
                  'No clear path from views to customers',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-black/10 bg-white p-5 text-sm font-medium text-neutral-800 shadow-sm transition hover:border-teal-500/40">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">Process</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">A simple path from confusion to clarity.</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Identify the right path',
                desc: 'We learn about your business, where you are now, and whether you need education, guidance, or full management.',
              },
              {
                step: '02',
                title: 'Build your growth system',
                desc: 'We clarify your messaging, content direction, and strategy so your social media supports real business growth.',
              },
              {
                step: '03',
                title: 'Execute with consistency',
                desc: 'Whether you are learning, collaborating, or handing it off, the goal is the same: consistency, confidence, and results.',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-[2rem] border border-black/10 bg-white p-7 shadow-sm">
                <div className="text-sm font-black tracking-[0.25em] text-teal-500">{item.step}</div>
                <h3 className="mt-4 text-xl font-black">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="results" className="bg-black text-white">
          <div className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/50">Trust + proof</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Built to earn trust before the call.</h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/75">
                  This site is structured to clearly explain the offers, reduce confusion, and move qualified visitors toward the next best step.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {[
                  {
                    title: 'Clear offer positioning',
                    copy: 'Visitors instantly understand the three paths instead of trying to guess what the business actually does.',
                  },
                  {
                    title: 'Stronger conversion flow',
                    copy: 'Every section leads naturally toward a strategy call, offer selection, or email capture point.',
                  },
                  {
                    title: 'Premium brand perception',
                    copy: 'A refined, high-contrast visual system helps the brand feel trustworthy, modern, and intentional.',
                  },
                  {
                    title: 'Scalable structure',
                    copy: 'This foundation supports future coaching, community, lead magnets, and case study expansion.',
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                    <div className="mb-3 h-1.5 w-12 rounded-full bg-teal-500" />
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="rounded-[2rem] border border-black/10 bg-neutral-100 p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">About IGH MEDIA</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight">Social media should feel intentional, not overwhelming.</h2>
            </div>
            <div>
              <p className="text-base leading-8 text-neutral-700">
                IGH MEDIA helps business owners stop treating social media like a guessing game and start using it like a real growth tool. We work with brands that want more than random content and inconsistent posting — they want a clear system that builds trust, creates momentum, and supports real business growth. Whether you want to learn how to run your own social media, get expert one-on-one support, or hand the entire process off to a trusted partner, our approach is built around clarity, consistency, and strategy.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {['Clarity over chaos', 'Strategy over random posting', 'Consistency over hype', 'Results over vanity metrics'].map((value) => (
                  <div key={value} className="rounded-2xl border border-black/10 bg-white p-4 text-sm font-semibold shadow-sm transition hover:border-teal-500/40">
                    {value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-y border-black/10 bg-neutral-50">
          <div className="mx-auto max-w-5xl px-4 py-18 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">FAQ</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Questions business owners usually ask first.</h2>
            </div>
            <div className="mt-10 space-y-4">
              {faqs.map((item) => (
                <details key={item.q} className="group rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-sm transition hover:border-teal-500/40">
                  <summary className="cursor-pointer list-none text-base font-bold text-neutral-900">
                    {item.q}
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-neutral-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">Next step</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Let’s find the right <span className="text-teal-500">growth path</span> for your business.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600">
                Book a strategy call to talk through your goals, your current social media presence, and which offer makes the most sense for where you are right now.
              </p>
              <div className="mt-8 space-y-3 text-sm text-neutral-700">
                <p><span className="font-semibold text-black">Email:</span> hello@ighmedia.co</p>
                <p><span className="font-semibold text-black">Response time:</span> Within 1–2 business days</p>
                <p><span className="font-semibold text-black">Best for:</span> Business owners looking for strategy, coaching, or done-for-you support</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-lg sm:p-8">
              <form className="grid gap-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-neutral-800">Name</label>
                  <input id="name" type="text" className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-teal-500" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-neutral-800">Email</label>
                  <input id="email" type="email" className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-teal-500" placeholder="you@example.com" />
                </div>
                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-semibold text-neutral-800">I’m interested in</label>
                  <select id="service" className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-teal-500">
                    <option>Do It Alone</option>
                    <option>Do It Together</option>
                    <option>Hire the Expert</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-neutral-800">Tell us about your business</label>
                  <textarea id="message" rows={5} className="w-full rounded-2xl border border-black/10 px-4 py-3 outline-none transition focus:border-teal-500" placeholder="What do you sell, what platform are you using, and what kind of support are you looking for?" />
                </div>
                <button type="button" className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-500">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-neutral-600 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 IGH MEDIA. Built for clarity, consistency, and growth.</p>
          <div className="flex gap-5">
            <a href="#offers" className="hover:text-teal-500">Offers</a>
            <a href="#about" className="hover:text-teal-500">About</a>
            <a href="#contact" className="hover:text-teal-500">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
