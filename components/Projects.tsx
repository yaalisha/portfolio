const projects = [
  {
    idx: "/ 001 — Minor Project",
    name: "Landslide Detection System",
    desc: "An ML-powered system to detect and predict landslide-prone areas using terrain and sensor data — designed to give vulnerable communities early warnings and reduce disaster impact.",
    tags: ["Python", "Machine Learning", "OpenCV", "Data Analysis"],
    link: "https://github.com/yaalisha",
  },
  {
    idx: "/ 002 — Major Project",
    name: "Transparent Subsidy Distribution",
    desc: "A digital system that brings accountability to government subsidy distribution — eliminating inefficiencies and ensuring aid reaches the right people through a traceable, verifiable platform.",
    tags: ["Python", "Web Dev", "MySQL", "System Design"],
    link: "https://github.com/yaalisha",
  },
  {
    idx: "/ 003 — Hackathon Project",
    name: "Volleyball Highlight Generation",
    desc: "A computer vision system that automatically identifies and clips key moments from volleyball match footage. Competed nationally and reached the Top 10 among all teams.",
    tags: ["Python", "Computer Vision", "OpenCV", "Deep Learning"],
    link: "https://github.com/yaalisha",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-20 py-32 bg-cream">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-7 h-px bg-gold" />
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-sage">Projects</span>
        </div>
        <h2 className="font-serif font-black leading-none tracking-[-0.03em] text-forest" style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)" }}>
          Things I've <em className="italic text-fern">Built</em>
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.name} className="proj-card group bg-parchment border border-forest/12 rounded-sm p-10 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(10,31,28,0.1)]">
            <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-moss to-gold scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100" />
            <p className="font-mono text-[0.72rem] text-fern mb-5 tracking-[0.06em]">{p.idx}</p>
            <h3 className="font-serif text-[1.55rem] font-bold text-forest mb-4 tracking-[-0.02em] leading-[1.15]">{p.name}</h3>
            <p className="text-[0.9rem] text-ink/75 leading-[1.8] mb-6">{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-7">
              {p.tags.map((t) => (
                <span key={t} className="px-3 py-1 bg-forest/8 border border-forest/18 rounded-full text-[0.7rem] font-medium text-moss tracking-[0.04em]">{t}</span>
              ))}
            </div>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.75rem] text-sage tracking-[0.06em] transition-colors hover:text-forest">
              ⌥ View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
