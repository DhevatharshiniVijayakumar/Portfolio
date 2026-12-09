"use client";

import { useEffect, useState } from "react";
import { roles } from "../../lib/assistant";

// Thin progress bar at the top that fills as you scroll.
export function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById("progress");
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div id="progress" className="progress" aria-hidden="true" />;
}

// Soft light that follows the pointer over any element with class "spot".
export function Spotlight() {
  useEffect(() => {
    const move = (e) => {
      const el = e.target.closest?.(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}

// Types out and rotates through a list of roles.
export function RoleTyper() {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let n = roles[0].length;
    let deleting = false;
    let t;
    const tick = () => {
      const word = roles[i];
      if (!deleting) {
        n += 1;
        setText(word.slice(0, n));
        if (n >= word.length) {
          deleting = true;
          t = setTimeout(tick, 1800);
          return;
        }
        t = setTimeout(tick, 70);
      } else {
        n -= 1;
        setText(word.slice(0, n));
        if (n <= 0) {
          deleting = false;
          i = (i + 1) % roles.length;
        }
        t = setTimeout(tick, 35);
      }
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <span className="typer" aria-label={roles.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
