import { useInView } from '../hooks/useInView'

const cards = [
  {
    title: 'Curated Venues',
    description: 'We partner with intimate restaurants and lounges — places designed for conversation, not volume. Reservations handled, menus pre-set.',
  },
  {
    title: 'Anti-Ghosting',
    description: 'Calendar syncing, gentle reminders, and accountability deposits ensure every seat is filled. Because empty chairs ruin the chemistry.',
  },
  {
    title: 'Smart Matching',
    description: 'Our engine balances similarity and diversity — pairing a founder with an artist, a physician with a policy maker. Homophily meets serendipity.',
  },
  {
    title: 'The Vibe Check',
    description: 'After every dinner, rate the energy. Your feedback sharpens the algorithm and rewards great company — building a self-improving ecosystem.',
  },
]

function FadeCard({ children, className = '', delay = 0 }) {
  const [ref, isVisible] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: isVisible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}

export default function Experience() {
  const [eyebrowRef, eyebrowVisible] = useInView()
  const [titleRef, titleVisible] = useInView()

  return (
    <section className="py-[120px] max-md:py-20" id="experience">
      <div className="max-w-[1200px] mx-auto px-6">
        <p
          ref={eyebrowRef}
          className={`text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-4 transition-all duration-700 ease-out ${
            eyebrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          The Experience
        </p>
        <h2
          ref={titleRef}
          className={`text-[clamp(2rem,4vw,3.2rem)] font-semibold mb-16 max-md:mb-12 tracking-[-0.02em] leading-[1.15] transition-all duration-700 ease-out ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Not networking.<br />Not dating. <em className="font-serif italic text-accent">Gathering.</em>
        </h2>

        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {/* Large feature card spanning full width */}
          <FadeCard className="col-span-3 max-lg:col-span-2 max-md:col-span-1 bg-[linear-gradient(135deg,rgba(196,101,74,0.05),rgba(196,101,74,0.02))] border border-[rgba(196,101,74,0.12)] rounded-[20px] p-9 px-7 transition-all duration-300 hover:border-border-hover hover:-translate-y-1">
            <div className="grid grid-cols-[auto_1fr] gap-8 items-center max-md:grid-cols-1 max-md:text-center">
              <div className="w-20 h-20 text-accent max-md:mx-auto">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="8" y="24" width="48" height="28" rx="4" />
                  <path d="M20 24V16a12 12 0 0124 0v8" />
                  <circle cx="32" cy="38" r="4" />
                  <path d="M32 42v4" />
                </svg>
              </div>
              <div>
                <h3 className="text-[1.1rem] font-semibold mb-2.5">Verified Trust, Not Vibes</h3>
                <p className="text-[0.9rem] text-text-secondary leading-[1.65]">
                  Every person at the table has passed the same rigorous screening. No catfishing. No crypto bros cold-pitching. Just real humans who've earned their seat.
                </p>
              </div>
            </div>
          </FadeCard>

          {cards.map((card, i) => (
            <FadeCard
              key={card.title}
              delay={(i + 1) * 50}
              className="bg-bg-card border border-border rounded-[20px] p-9 px-7 transition-all duration-300 hover:border-border-hover hover:-translate-y-1 shadow-[0_1px_12px_rgba(44,34,24,0.03)]"
            >
              <h3 className="text-[1.1rem] font-semibold mb-2.5">{card.title}</h3>
              <p className="text-[0.9rem] text-text-secondary leading-[1.65]">{card.description}</p>
            </FadeCard>
          ))}
        </div>
      </div>
    </section>
  )
}
