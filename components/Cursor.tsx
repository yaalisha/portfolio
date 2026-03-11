"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);

    const loop = () => {
      if (dot.current) { dot.current.style.left = mx + "px"; dot.current.style.top = my + "px"; }
      rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
      if (ring.current) { ring.current.style.left = rx + "px"; ring.current.style.top = ry + "px"; }
      requestAnimationFrame(loop);
    };
    loop();

    const targets = document.querySelectorAll("a,button,.proj-card,.ach-item,.comm-card,.sk");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        if (dot.current) { dot.current.style.width = "18px"; dot.current.style.height = "18px"; }
        if (ring.current) { ring.current.style.width = "58px"; ring.current.style.height = "58px"; }
      });
      el.addEventListener("mouseleave", () => {
        if (dot.current) { dot.current.style.width = "10px"; dot.current.style.height = "10px"; }
        if (ring.current) { ring.current.style.width = "40px"; ring.current.style.height = "40px"; }
      });
    });

    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div ref={dot} className="fixed w-[10px] h-[10px] bg-forest rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-200" />
      <div ref={ring} className="fixed w-[40px] h-[40px] border border-sage rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 opacity-40 transition-[width,height] duration-200" />
    </>
  );
}
