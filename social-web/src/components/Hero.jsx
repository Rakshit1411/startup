import { useInView } from '../hooks/useInView'

function FadeIn({ children, className = '', delay = '' }) {
  const [ref, isVisible] = useInView()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${delay} ${className}`}
    >
      {children}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-[120px] pb-20 overflow-hidden">
      {/* Glow */}
      <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(196,101,74,0.07)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 text-center max-w-[800px] relative z-[1]">
        <FadeIn>
          <p className="inline-block text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-7 py-2 px-5 border border-[rgba(196,101,74,0.25)] rounded-full">
            Invitation Only
          </p>
        </FadeIn>

        <FadeIn>
          <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-semibold leading-[1.1] mb-6 tracking-[-0.02em]">
            The dinner table<br />
            <em className="font-serif italic text-accent">you've been missing.</em>
          </h1>
        </FadeIn>

        <FadeIn>
          <p className="text-[1.15rem] text-text-secondary max-w-[560px] mx-auto mb-10 leading-[1.7]">
            We match 4–6 verified strangers for curated, real-world dinners.
            No swiping. No small talk. Just the conversations that
            actually matter.
          </p>
        </FadeIn>

        <FadeIn>
          <div className="flex gap-4 justify-center flex-wrap mb-16">
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center py-3.5 px-8 rounded-full text-[0.95rem] font-medium bg-gradient-to-br from-accent to-accent-light text-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(196,101,74,0.25)] transition-all duration-300"
            >
              Request Early Access
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center py-3.5 px-8 rounded-full text-[0.95rem] font-medium bg-transparent text-text-secondary border border-border-hover hover:text-text-primary hover:border-text-muted transition-all duration-300"
            >
              See How It Works
            </a>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex items-center justify-center gap-10 max-md:flex-col max-md:gap-5">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-2xl font-semibold text-accent">8/10</span>
              <span className="text-[0.8rem] text-text-muted tracking-[0.05em] uppercase">Minimum Trust Score</span>
            </div>
            <div className="w-px h-10 bg-border max-md:w-10 max-md:h-px" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-2xl font-semibold text-accent">4–6</span>
              <span className="text-[0.8rem] text-text-muted tracking-[0.05em] uppercase">Guests Per Table</span>
            </div>
            <div className="w-px h-10 bg-border max-md:w-10 max-md:h-px" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-2xl font-semibold text-accent">100%</span>
              <span className="text-[0.8rem] text-text-muted tracking-[0.05em] uppercase">Identity Verified</span>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-[0.75rem] tracking-[0.1em] uppercase">
        <span>Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-text-muted to-transparent animate-[scrollPulse_2s_ease-in-out_infinite]" />
      </div>
    </section>
  )
}
