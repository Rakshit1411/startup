import { useInView } from '../hooks/useInView'

const factors = [
  { name: 'Identity Verification', detail: 'Cross-platform consistency, Proof of Personhood', width: 95 },
  { name: 'Network Density', detail: 'Real connections, not follower counts', width: 88 },
  { name: 'Professional Signal', detail: 'LinkedIn tenure, career trajectory, endorsements', width: 82 },
  { name: 'Community Feedback', detail: 'Post-dinner Vibe Checks from fellow diners', width: 90 },
]

function FactorBar({ factor }) {
  const [ref, isVisible] = useInView({ threshold: 0.5 })
  return (
    <div ref={ref} className="flex flex-col gap-2.5">
      <div className="w-full h-1 bg-[rgba(44,34,24,0.08)] rounded-sm overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-sm transition-all duration-[1.2s] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ width: isVisible ? `${factor.width}%` : '0%' }}
        />
      </div>
      <div className="flex justify-between items-baseline max-md:flex-col max-md:gap-0.5">
        <span className="text-[0.9rem] font-medium">{factor.name}</span>
        <span className="text-[0.8rem] text-text-muted">{factor.detail}</span>
      </div>
    </div>
  )
}

export default function TrustEngine() {
  const [eyebrowRef, eyebrowVisible] = useInView()
  const [titleRef, titleVisible] = useInView()
  const [descRef, descVisible] = useInView()
  const [cardRef, cardVisible] = useInView()

  return (
    <section className="py-[120px] max-md:py-20 bg-bg-secondary" id="trust">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 gap-20 items-center max-lg:grid-cols-1 max-lg:gap-12">
          <div>
            <p
              ref={eyebrowRef}
              className={`text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-4 transition-all duration-700 ease-out ${
                eyebrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              The Trust Engine
            </p>
            <h2
              ref={titleRef}
              className={`text-[clamp(2rem,4vw,3.2rem)] font-semibold mb-16 max-md:mb-12 tracking-[-0.02em] leading-[1.15] transition-all duration-700 ease-out ${
                titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Exclusivity isn't elitism.<br />It's <em className="font-serif italic text-accent">safety.</em>
            </h2>
            <p
              ref={descRef}
              className={`text-[1.05rem] text-text-secondary leading-[1.7] mb-12 transition-all duration-700 ease-out ${
                descVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Every member passes a multi-dimensional verification before they
              can see a single table. Our Trust Score isn't a vanity metric — it's
              the foundation of every interaction on the platform.
            </p>
            <div className="flex flex-col gap-7">
              {factors.map((f) => (
                <FactorBar key={f.name} factor={f} />
              ))}
            </div>
          </div>

          {/* Trust Score Card */}
          <div
            ref={cardRef}
            className={`flex justify-center max-lg:order-first transition-all duration-700 ease-out ${
              cardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="bg-bg-card border border-border rounded-[20px] py-12 px-10 text-center max-w-[320px] w-full shadow-[0_2px_20px_rgba(44,34,24,0.04)]">
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg viewBox="0 0 160 160" className="w-full h-full">
                  <circle cx="80" cy="80" r="70" stroke="rgba(44,34,24,0.08)" strokeWidth="8" fill="none" />
                  <circle
                    cx="80" cy="80" r="70"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    fill="none"
                    className="score-circle"
                    transform="rotate(-90 80 80)"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#C4654A" />
                      <stop offset="100%" stopColor="#D4886F" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[2.5rem] font-bold text-accent leading-none">8.7</span>
                  <span className="text-sm text-text-muted mt-1">/ 10</span>
                </div>
              </div>
              <p className="text-[0.85rem] text-text-secondary mb-6 tracking-[0.05em] uppercase">Trust Score</p>
              <div className="flex flex-col gap-2">
                {['Identity Verified', 'LinkedIn Connected', '3 Dinners Attended'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-block text-[0.78rem] py-2 px-4 bg-[rgba(196,101,74,0.06)] border border-[rgba(196,101,74,0.15)] rounded-full text-accent"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
