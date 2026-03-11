const achievements = [
  { name: "Top 10 — Volleyball Highlight Generation", sub: "Competed amongst 50+ teams, reached the final top 10", org: "Turboline × IIMS Hackathon" },
  { name: "Top 10 — Landslide Detection", sub: "ML-based disaster prediction project, national recognition", org: "Orbit Engineering Expo" },
  { name: "Social Media Associate", sub: "Selected to represent and promote GDG Nepal's mission", org: "GDG Nepal" },
  { name: "Bachelors in Computer Engineering", sub: "Consistently engaged in applied engineering and research projects", org: "Sagarmatha Engineering College" },
];

export default function Achievements() {
  return (
    <section id="awards" className="px-20 py-32 bg-parchment">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-7 h-px bg-gold" />
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-sage">Recognition</span>
        </div>
        <h2 className="font-serif font-black leading-none tracking-[-0.03em] text-forest" style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)" }}>
          My <em className="italic text-fern">Achievements</em>
        </h2>
      </div>

      <div>
        {achievements.map((a, i) => (
          <div key={i} className="ach-item group grid grid-cols-[1fr_auto] gap-12 items-center py-9 border-b border-forest/9 last:border-none transition-all duration-200">
            <div>
              <div className="font-serif text-[1.5rem] font-semibold text-forest tracking-[-0.02em] transition-colors duration-200 group-hover:text-moss">{a.name}</div>
              <div className="font-mono text-[0.7rem] text-fern mt-1 tracking-[0.04em]">{a.sub}</div>
            </div>
            <div className="font-mono text-[0.7rem] text-sage tracking-[0.06em] text-right whitespace-nowrap">{a.org}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
