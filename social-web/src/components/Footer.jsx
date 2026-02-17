export default function Footer() {
  return (
    <footer className="pt-20 pb-10 border-t border-border">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-15">
        {/* Brand */}
        <div className="flex justify-between items-start max-md:flex-col max-md:gap-3">
          <a href="#" className="flex items-center gap-2.5 text-xl font-semibold">
            <span className="text-accent text-[1.1rem]">&#9670;</span>
            <span>Gather</span>
          </a>
          <p className="text-[0.9rem] text-text-muted leading-relaxed">
            Intimate Social Networking.<br />Trust-first. Human-first.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-3 gap-10 max-md:grid-cols-1 max-md:gap-8">
          <div className="flex flex-col gap-3.5">
            <h4 className="text-[0.8rem] tracking-[0.1em] uppercase text-text-muted font-medium">Product</h4>
            <a href="#how-it-works" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">How It Works</a>
            <a href="#trust" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Trust Engine</a>
            <a href="#experience" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">The Experience</a>
          </div>
          <div className="flex flex-col gap-3.5">
            <h4 className="text-[0.8rem] tracking-[0.1em] uppercase text-text-muted font-medium">Company</h4>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">About</a>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Careers</a>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Press</a>
          </div>
          <div className="flex flex-col gap-3.5">
            <h4 className="text-[0.8rem] tracking-[0.1em] uppercase text-text-muted font-medium">Legal</h4>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Privacy</a>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Terms</a>
            <a href="#" className="text-[0.9rem] text-text-secondary hover:text-text-primary transition-colors duration-300">Security</a>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-border text-center">
          <p className="text-[0.8rem] text-text-muted">&copy; 2026 Gather. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
