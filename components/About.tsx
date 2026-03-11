const skills = [
  "Python", "Machine Learning", "TensorFlow / Keras",
  "OpenCV", "HTML / CSS", "JavaScript",
  "MySQL", "Git & GitHub", "Data Analysis", "Problem Solving",
];

export default function About() {
  return (
    <section id="about" className="px-20 py-32 bg-forest relative overflow-hidden">
      <div className="absolute -right-48 -top-24 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(90,143,110,0.15),transparent_70%)] pointer-events-none" />

      <div className="mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-7 h-px bg-gold-lt" />
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-mist">About Me</span>
        </div>
        <h2 className="font-serif font-black leading-none tracking-[-0.03em] text-parchment" style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)" }}>
          Who I <em className="italic text-mist">Am</em>
        </h2>
      </div>

      <div className="grid grid-cols-[1.2fr_1fr] gap-28 items-start">
        <div className="space-y-5 text-parchment/70 leading-[1.95] text-[1rem]">
          <p>
            Hi, I'm <strong className="text-parchment font-semibold">Alisha Chaudhary</strong> — a Computer Engineering student from{" "}
            <strong className="text-parchment font-semibold">Kupondole, Lalitpur</strong>, studying at Sagarmatha Engineering College.
            I love solving problems and turning complexity into something simple, elegant, and useful.
          </p>
          <p>
            I thrive in <span className="text-gold-lt">focused, peaceful environments</span> where good work gets done quietly.
            I'm resilient by nature — when I set my sights on something, I follow through completely.
          </p>
          <p>
            Outside of engineering, I paint and bake — two disciplines that have taught me patience,
            precision, and the value of making something beautiful from scratch.
          </p>

          <div className="w-full h-px bg-gradient-to-r from-gold-lt to-transparent my-10" />

          <div className="flex gap-16">
            {[["4", "Projects Built"], ["2×", "Hackathon Top 10"], ["∞", "Curiosity"]].map(([val, lbl]) => (
              <div key={lbl}>
                <div className="font-serif text-5xl font-bold text-gold-lt leading-none mb-1">{val}</div>
                <div className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-parchment/40">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[0.78rem] tracking-[0.1em] uppercase text-parchment mb-6">Tech I Work With</p>
          <div className="grid grid-cols-2 gap-3">
            {skills.map((skill) => (
              <div key={skill} className="sk flex items-center gap-3 px-4 py-3 border border-parchment/10 rounded-sm font-mono text-[0.78rem] text-parchment/55 transition-all duration-200 hover:border-gold-lt hover:text-gold-lt">
                <span className="w-[5px] h-[5px] bg-gold-lt rounded-full flex-shrink-0" />
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
