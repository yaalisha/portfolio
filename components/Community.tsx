const cards = [
  { icon: "🌐", name: "GDG Nepal", body: "Active member and Social Media Associate at Google Developer Groups Nepal — helping make Google's developer tools and products more accessible to Nepal's growing tech community." },
  { icon: "📣", name: "Tech Outreach", body: "Contributing to workshops, digital campaigns and community events that connect Nepali developers to global tools, opportunities and networks in tech." },
  { icon: "🎯", name: "Hackathon Culture", body: "A firm believer in collaborative building. Hackathons have sharpened my ability to work fast, think creatively under pressure, and ship something real in hours." },
];

export default function Community() {
  return (
    <section id="community" className="px-20 py-32 bg-linen">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-7 h-px bg-gold" />
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-sage">Community</span>
        </div>
        <h2 className="font-serif font-black leading-none tracking-[-0.03em] text-forest" style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)" }}>
          Giving <em className="italic text-fern">Back</em>
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {cards.map((c) => (
          <div key={c.name} className="comm-card bg-parchment border border-forest/10 rounded-sm p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(10,31,28,0.08)] hover:border-sage">
            <div className="w-12 h-12 bg-forest/8 rounded-full flex items-center justify-center text-xl mb-6">{c.icon}</div>
            <h3 className="font-serif text-[1.25rem] font-bold text-forest mb-2 tracking-[-0.01em]">{c.name}</h3>
            <p className="text-[0.88rem] text-ink/72 leading-[1.8]">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
