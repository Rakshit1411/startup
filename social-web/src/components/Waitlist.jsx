import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { supabase } from '../lib/supabase'

export default function Waitlist() {
  const [fname, setFname] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [linkedin, setLinkedin] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [eyebrowRef, eyebrowVisible] = useInView()
  const [titleRef, titleVisible] = useInView()
  const [subtitleRef, subtitleVisible] = useInView()
  const [formRef, formVisible] = useInView()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error: insertError } = await supabase
      .from('waitlist')
      .insert({ fname, email, city, linkedin: linkedin || null })

    setLoading(false)

    if (insertError) {
      console.error('Supabase insert error:', insertError)
      if (insertError.code === '42P01') {
        setError('Waitlist table not found. Please create it in your Supabase dashboard.')
      } else if (insertError.code === '42501' || insertError.message?.includes('row-level security')) {
        setError('Permission denied. Please enable INSERT for anon users on the waitlist table.')
      } else if (insertError.code === '23505') {
        setError('This email is already on the waitlist!')
      } else {
        setError(insertError.message || 'Something went wrong. Please try again.')
      }
      return
    }

    setSubmitted(true)
  }

  const inputClass =
    'w-full py-4 px-5 bg-bg-card border border-border rounded-xl text-text-primary font-sans text-[0.95rem] outline-none transition-all duration-300 placeholder:text-text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(196,101,74,0.12)]'

  return (
    <section className="py-[120px] max-md:py-20 relative overflow-hidden" id="waitlist">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="relative max-w-[640px] mx-auto text-center">
          {/* Glow */}
          <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(196,101,74,0.05)_0%,transparent_70%)] pointer-events-none" />

          <p
            ref={eyebrowRef}
            className={`text-[0.8rem] font-medium tracking-[0.2em] uppercase text-accent mb-4 transition-all duration-700 ease-out ${
              eyebrowVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Join the Waitlist
          </p>
          <h2
            ref={titleRef}
            className={`text-[clamp(2rem,4vw,3.2rem)] font-semibold mb-16 max-md:mb-12 tracking-[-0.02em] leading-[1.15] transition-all duration-700 ease-out ${
              titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Your seat is waiting.
          </h2>
          <p
            ref={subtitleRef}
            className={`text-[1.05rem] text-text-secondary mb-10 leading-[1.7] transition-all duration-700 ease-out ${
              subtitleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            We're onboarding our founding members city by city.
            Request access and we'll reach out when we arrive in yours.
          </p>

          {!submitted ? (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className={`flex flex-col gap-4 transition-all duration-700 ease-out ${
                formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                <input
                  type="text"
                  placeholder="First name"
                  required
                  value={fname}
                  onChange={(e) => setFname(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                <input
                  type="text"
                  placeholder="City"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="url"
                  placeholder="LinkedIn URL (optional)"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className={inputClass}
                />
              </div>
              {error && (
                <p className="text-red-400 text-[0.85rem]">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center py-3.5 px-8 rounded-full text-[0.95rem] font-medium bg-gradient-to-br from-accent to-accent-light text-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(196,101,74,0.25)] transition-all duration-300 cursor-pointer border-none disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
              >
                {loading ? 'Submitting…' : 'Request Early Access'}
              </button>
              <p className="text-[0.78rem] text-text-muted mt-2">
                By requesting access you agree to our verification process. We'll never sell your data.
              </p>
            </form>
          ) : (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-light text-white text-3xl inline-flex items-center justify-center mb-5">
                &#10003;
              </div>
              <h3 className="text-2xl font-semibold mb-2">You're on the list.</h3>
              <p className="text-text-secondary">We'll be in touch when Gather arrives in your city.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
