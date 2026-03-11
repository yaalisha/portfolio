"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Achievements" },
  { href: "#community", label: "Community" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[400] flex items-center justify-between px-20 transition-all duration-300 ${
      scrolled ? "py-4 bg-parchment/95 backdrop-blur-xl shadow-[0_1px_0_rgba(23,74,67,0.12)]" : "py-6 bg-transparent"
    }`}>
      <a href="#home" className="font-serif text-2xl font-bold text-forest tracking-tight">
        Alisha<em className="text-gold not-italic">.</em>
      </a>
      <ul className="flex gap-11 list-none">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="font-mono text-[0.78rem] tracking-[0.15em] uppercase text-forest no-underline relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-[width] duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
        <li>
          <a href="#contact" className="font-mono text-[0.78rem] tracking-[0.14em] uppercase px-6 py-2 bg-forest text-white rounded-sm transition-colors duration-200 hover:bg-moss">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
