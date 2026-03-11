export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-20 pt-24 pb-24 relative overflow-hidden bg-parchment text-center">
      {/* Decorative orbs */}
      <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full border border-forest/10 pointer-events-none">
        <div className="absolute inset-10 rounded-full border border-forest/[0.06]" />
        <div className="absolute inset-20 rounded-full border border-dashed border-gold/15" />
      </div>
      <div className="absolute left-[-120px] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-forest/[0.07] pointer-events-none">
        <div className="absolute inset-10 rounded-full border border-dashed border-gold/10" />
      </div>

      {/* Tag */}
      <div className="font-mono text-[0.68rem] tracking-[0.2em] uppercase text-sage mb-10 flex items-center gap-3 animate-fade-up-1">
        <span className="w-10 h-px bg-gold" />
        Hey there, I&apos;m
        <span className="w-10 h-px bg-gold" />
      </div>

      {/* Name — single line */}
      <h1 className="font-serif font-black leading-[0.95] tracking-[-0.03em] text-forest mb-8 animate-fade-up-2 whitespace-nowrap" style={{ fontSize: "clamp(3.5rem, 7.5vw, 7.5rem)" }}>
        Alisha <em className="italic font-bold text-moss">Chaudhary.</em>
      </h1>

      {/* Description */}
      <p className="text-[1.05rem] text-ink/80 leading-[1.9] max-w-2xl mb-14 animate-fade-up-3">
        I like making <strong className="text-forest font-semibold">fun,</strong> interactive things with code.<br />
        I also <strong className="text-forest font-semibold">paint</strong> &amp; <em className="italic text-moss">bake</em> those things.
      </p>

      {/* Buttons */}
      <div className="flex gap-5 flex-wrap justify-center animate-fade-up-4">
        <a href="#projects" className="font-mono text-[0.78rem] tracking-[0.1em] uppercase px-10 py-4 bg-forest text-parchment border-2 border-forest rounded-sm transition-all duration-300 hover:bg-transparent hover:text-forest">
          View My Work
        </a>
        <a href="#contact" className="font-mono text-[0.78rem] tracking-[0.1em] uppercase px-10 py-4 bg-transparent text-forest border-2 border-forest/35 rounded-sm transition-all duration-300 hover:bg-forest hover:text-parchment hover:border-forest">
          Get In Touch
        </a>
      </div>

      {/* Stats row */}
      <div className="flex gap-16 mt-20 animate-fade-up-5 border-t border-forest/10 pt-10 w-full max-w-2xl justify-center">
        {[["4", "Projects Built"], ["2×", "Hackathon Top 10"], ["∞", "Curiosity"]].map(([val, lbl]) => (
          <div key={lbl} className="text-center">
            <div className="font-serif text-4xl font-bold text-forest leading-none mb-1">{val}</div>
            <div className="font-mono text-[0.62rem] tracking-[0.1em] uppercase text-sage/70">{lbl}</div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 flex items-center gap-3 font-mono text-[0.62rem] tracking-[0.2em] uppercase text-mist">
        <span className="w-8 h-px bg-mist" />
        Scroll to explore
        <span className="w-8 h-px bg-mist" />
      </div>
    </section>
  );
}
