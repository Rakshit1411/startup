import { useInView } from '../hooks/useInView'

const steps = [
  {
    number: '01',
    title: 'Get Verified',
    description: 'Connect your LinkedIn and Instagram. Our Trust Engine cross-references your identity, network depth, and professional history to generate your Trust Score.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="24" cy="16" r="8" />
        <path d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Build Your Profile',
    description: "Tell us what lights you up — your passions, professional background, and the kind of conversation you crave. No bios. No selfies. Just signal.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M24 4l6 12 13 2-9.5 9 2.5 13L24 34l-12 6 2.5-13L5 18l13-2z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Get Matched',
    description: 'Our ML engine assembles your table — balancing shared interests with diverse perspectives. Every group is engineered for chemistry.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="20" r="6" />
        <circle cx="32" cy="20" r="6" />
        <circle cx="24" cy="34" r="6" />
        <path d="M20.5 17L27.5 17M18 25L22 30M30 25L26 30" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Show Up',
    description: "Arrive at a handpicked venue. No agenda, no pitch decks — just a great meal with people worth knowing. After, rate the vibe to refine future matches.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 38V18l18-12 18 12v20a2 2 0 01-2 2H8a2 2 0 01-2-2z" />
        <path d="M18 40V28h12v12" />
      </svg>
    ),
  },
]

function StepCard({ step, index }) {
  const [ref, isVisible] = useInView()
  return (
    <div
      ref={ref}
      className={`bg-bg-card border border-border rounded-[20px] p-9 px-7 shadow-[0_1px_12px_rgba(44,34,24,0.03)] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-bg-card-hover hover:border-border-hover hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
    >
      <div className="text-[0.75rem] font-semibold text-accent tracking-[0.1em] mb-5">
        {step.number}
      </div>
      <div className="w-12 h-12 mb-6 text-accent">{step.icon}</div>
      <h3 className="text-[1.15rem] font-semibold mb-3">{step.title}</h3>
      <p className="text-[0.9rem] text-text-secondary leading-[1.65]">{step.description}</p>
    </div>
  )
}

export default function HowItWorks() {
  const [eyebrowRef, eyebrowVisible] = useInView()
  const [titleRef, titleVisible] = useInView()

  return (
    <section className="py-[120px] max-md:py-20" id="how-it-works">
      <div className="max-w-[1200px] mx-auto px-6">
        <p
          ref={eyebrowRef}
          className={`text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-4 transition-all duration-700 ease-out ${
            eyebrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          The Process
        </p>
        <h2
          ref={titleRef}
          className={`text-[clamp(2rem,4vw,3.2rem)] font-semibold mb-16 max-md:mb-12 tracking-[-0.02em] leading-[1.15] transition-all duration-700 ease-out ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Four steps to your next<br />great conversation.
        </h2>
        <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
