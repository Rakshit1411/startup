import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    setMenuOpen(false)
    if (href === '#') return
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      const offset = 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        scrolled
          ? 'py-3 bg-[rgba(251,247,242,0.9)] backdrop-blur-[20px] border-b border-border'
          : 'py-5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 text-xl font-semibold">
          <span className="text-accent text-[1.1rem]">&#9670;</span>
          <span>Gather</span>
        </a>

        <ul
          className={`md:flex items-center gap-9 list-none ${
            menuOpen
              ? 'flex flex-col absolute top-full left-0 right-0 bg-[rgba(251,247,242,0.97)] backdrop-blur-[20px] p-6 gap-5 border-b border-border'
              : 'hidden'
          }`}
        >
          <li>
            <a
              href="#how-it-works"
              onClick={(e) => handleLinkClick(e, '#how-it-works')}
              className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              How It Works
            </a>
          </li>
          <li>
            <a
              href="#trust"
              onClick={(e) => handleLinkClick(e, '#trust')}
              className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              Trust
            </a>
          </li>
          <li>
            <a
              href="#experience"
              onClick={(e) => handleLinkClick(e, '#experience')}
              className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              The Experience
            </a>
          </li>
          <li>
            <a
              href="#waitlist"
              onClick={(e) => handleLinkClick(e, '#waitlist')}
              className="inline-flex items-center justify-center py-2.5 px-6 rounded-full text-[0.875rem] font-medium bg-[rgba(196,101,74,0.08)] text-accent border border-[rgba(196,101,74,0.2)] hover:bg-[rgba(196,101,74,0.14)] transition-colors duration-300"
            >
              Request Access
            </a>
          </li>
        </ul>

        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="w-[22px] h-[1.5px] bg-text-primary transition-all duration-300" />
          <span className="w-[22px] h-[1.5px] bg-text-primary transition-all duration-300" />
          <span className="w-[22px] h-[1.5px] bg-text-primary transition-all duration-300" />
        </button>
      </div>
    </nav>
  )
}
