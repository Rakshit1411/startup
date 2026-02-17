import { useInView } from '../hooks/useInView'

const testimonials = [
  {
    text: "\u201CI've been to a hundred networking events. This was the first time I actually forgot I was 'networking.' Three hours disappeared.\u201D",
    initial: 'S',
    name: 'Sarah M.',
    title: 'Product Lead, Series B Startup',
  },
  {
    text: '\u201CThe trust layer changes everything. Knowing everyone was vetted let me actually be myself. I left with two friends \u2014 not two LinkedIn connections.\u201D',
    initial: 'J',
    name: 'James K.',
    title: 'Architect & Urban Designer',
  },
  {
    text: "\u201CI moved to the city 6 months ago and couldn't crack the social scene. After one dinner, I had a group chat that's still active.\u201D",
    initial: 'P',
    name: 'Priya R.',
    title: 'Physician, Internal Medicine',
  },
]

function TestimonialCard({ t, index }) {
  const [ref, isVisible] = useInView()
  return (
    <div
      ref={ref}
      className={`bg-bg-card border border-border rounded-[20px] p-9 px-7 flex flex-col justify-between hover:border-border-hover transition-all duration-700 ease-out shadow-[0_1px_12px_rgba(44,34,24,0.03)] last:max-lg:col-span-2 last:max-md:col-span-1 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
    >
      <p className="text-base leading-[1.7] mb-7 text-text-secondary italic font-serif">
        {t.text}
      </p>
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-light text-white flex items-center justify-center font-semibold text-[0.9rem]">
          {t.initial}
        </div>
        <div>
          <span className="block text-[0.9rem] font-medium">{t.name}</span>
          <span className="block text-[0.8rem] text-text-muted">{t.title}</span>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const [eyebrowRef, eyebrowVisible] = useInView()
  const [titleRef, titleVisible] = useInView()

  return (
    <section className="py-[120px] max-md:py-20 bg-bg-secondary">
      <div className="max-w-[1200px] mx-auto px-6">
        <p
          ref={eyebrowRef}
          className={`text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-4 transition-all duration-700 ease-out ${
            eyebrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Early Voices
        </p>
        <h2
          ref={titleRef}
          className={`text-[clamp(2rem,4vw,3.2rem)] font-semibold mb-16 max-md:mb-12 tracking-[-0.02em] leading-[1.15] transition-all duration-700 ease-out ${
            titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          What the first tables are saying.
        </h2>
        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
