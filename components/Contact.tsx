"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="px-20 py-32 bg-forest relative overflow-hidden">
      <div className="absolute -left-36 -bottom-36 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(90,143,110,0.12),transparent_70%)] pointer-events-none" />

      <div className="mb-16">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-7 h-px bg-gold-lt" />
          <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-mist">Get In Touch</span>
        </div>
        <h2 className="font-serif font-black leading-none tracking-[-0.03em] text-parchment" style={{ fontSize: "clamp(2.8rem,5vw,4.5rem)" }}>
          Let's <em className="italic text-mist">Connect</em>
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-28">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-5">
            {[["Name", "text", "Your Name"], ["Email", "email", "your@email.com"]].map(([label, type, ph]) => (
              <div key={label} className="flex flex-col gap-2">
                <label className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-parchment/40">{label}</label>
                <input type={type} placeholder={ph} required className="bg-parchment/7 border border-parchment/14 rounded-sm px-4 py-3 font-sans text-[0.92rem] text-parchment placeholder:text-parchment/22 outline-none focus:border-gold-lt transition-colors" />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-parchment/40">Subject</label>
            <input type="text" placeholder="What's on your mind?" required className="bg-parchment/7 border border-parchment/14 rounded-sm px-4 py-3 font-sans text-[0.92rem] text-parchment placeholder:text-parchment/22 outline-none focus:border-gold-lt transition-colors" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-parchment/40">Message</label>
            <textarea placeholder="Tell me more..." required rows={5} className="bg-parchment/7 border border-parchment/14 rounded-sm px-4 py-3 font-sans text-[0.92rem] text-parchment placeholder:text-parchment/22 outline-none focus:border-gold-lt transition-colors resize-y" />
          </div>
          <button type="submit" className="self-start font-mono text-[0.78rem] tracking-[0.12em] uppercase px-10 py-4 bg-gold text-forest rounded-sm transition-colors hover:bg-gold-lt">
            Send Message →
          </button>
          {sent && <p className="font-mono text-[0.78rem] text-gold-lt">✓ Sent! I'll be in touch soon.</p>}
        </form>

        {/* Info */}
        <div>
          <p className="font-mono text-[1rem] font-medium text-parchment mb-4 leading-[1.6] tracking-[0.02em]">
            Open to opportunities &amp; great conversations.
          </p>
          <p className="text-[0.9rem] text-parchment/55 leading-[1.9] mb-11">
            Whether you have a project to collaborate on, a role to discuss, or just want to talk about tech and ideas — I'd love to hear from you. I respond within 24 hours.
          </p>

          <div className="flex flex-col gap-6 mb-11">
            {[
              { ico: "✉", lbl: "Email", val: "alishachaudhary783@gmail.com", href: "mailto:alishachaudhary783@gmail.com" },
              { ico: "📍", lbl: "Location", val: "Kupondole, Lalitpur, Nepal", href: null },
              { ico: "📱", lbl: "Phone", val: "+977 984-018-1341", href: "tel:+9779840181341" },
            ].map(({ ico, lbl, val, href }) => (
              <div key={lbl} className="flex items-start gap-4">
                <div className="w-9 h-9 flex-shrink-0 bg-gold/10 border border-gold/22 rounded-full flex items-center justify-center text-sm">{ico}</div>
                <div>
                  <div className="font-mono text-[0.62rem] tracking-[0.14em] uppercase text-parchment/35 mb-0.5">{lbl}</div>
                  {href ? (
                    <a href={href} className="text-[0.9rem] text-gold-lt no-underline">{val}</a>
                  ) : (
                    <span className="text-[0.9rem] text-parchment">{val}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 flex-wrap">
            {[
              { label: "GitHub", href: "https://github.com/yaalisha" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/alisha-chaudhary-999624260/" },
              { label: "Instagram", href: "https://www.instagram.com/_elsha_c/" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[0.72rem] tracking-[0.08em] px-5 py-2 border border-parchment/15 rounded-sm text-parchment/60 no-underline transition-all hover:border-gold-lt hover:text-gold-lt">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
