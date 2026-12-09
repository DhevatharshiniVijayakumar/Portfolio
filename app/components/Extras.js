"use client";

import { useEffect, useRef, useState } from "react";

const OPEN_ASSISTANT = "open-assistant";
const OPEN_PALETTE = "open-palette";

/* ---------- theme ---------- */
export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
  return next;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "dark");
  }, []);
  return (
    <button
      type="button"
      className="icon-btn theme-btn"
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      title="Switch theme"
      onClick={() => setTheme(toggleTheme())}
    >
      {theme === "light" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      )}
    </button>
  );
}

/* ---------- nav with active section ---------- */
export function NavLinks({ items, hide }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);
  return (
    <ul>
      {items.filter((i) => i.id !== hide).map((i) => (
        <li key={i.id}>
          <a
            href={`#${i.id}`}
            className={active === i.id ? "active" : ""}
            aria-current={active === i.id ? "true" : undefined}
          >
            {i.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function PaletteButton() {
  return (
    <button
      type="button"
      className="palette-btn"
      onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}
      aria-label="Open quick search"
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>
      <span>Search</span>
      <kbd>Ctrl K</kbd>
    </button>
  );
}

/* ---------- count-up numbers ---------- */
export function CountUp({ value }) {
  const m = String(value).match(/^([\d.]+)(.*)$/);
  const [text, setText] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = parseFloat(m[1]);
    const decimals = (m[1].split(".")[1] || "").length;
    const suffix = m[2];
    setText(`${(0).toFixed(decimals)}${suffix}`);
    let raf;
    const run = () => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setText(`${(target * eased).toFixed(decimals)}${suffix}`);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span ref={ref}>{text}</span>;
}

/* ---------- reveal on scroll ---------- */
export function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    els.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"));
      el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 5) * 80}ms`);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("in");
    });
    root.classList.add("js");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- particle network behind the hero ---------- */
export function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let parts = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -999, y: -999 };
    let c1 = "34,211,238";
    let c2 = "167,139,250";

    const readColors = () => {
      const light = document.documentElement.dataset.theme === "light";
      c1 = light ? "8,145,178" : "34,211,238";
      c2 = light ? "124,58,237" : "167,139,250";
    };

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(Math.floor((w * h) / 15000), 80);
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        ctx.fillStyle = `rgba(${c2},0.8)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.strokeStyle = `rgba(${c2},${0.28 * (1 - d / 120)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 160) {
          ctx.strokeStyle = `rgba(${c1},${0.6 * (1 - dm / 160)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          if (!reduce) {
            a.x += (mouse.x - a.x) * 0.004;
            a.y += (mouse.y - a.y) * 0.004;
          }
        }
      }
    };

    const loop = () => {
      if (visible && !document.hidden) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -999;
    };

    readColors();
    resize();
    const themeObs = new MutationObserver(readColors);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const vis = new IntersectionObserver((e) => (visible = e[0].isIntersecting));
    vis.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      vis.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />;
}

/* ---------- tilt on cards ---------- */
export function Tilt() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover)").matches
    )
      return;
    const move = (e) => {
      const el = e.target.closest?.("[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    };
    const out = (e) => {
      const el = e.target.closest?.("[data-tilt]");
      if (el && !el.contains(e.relatedTarget)) {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", out);
    };
  }, []);
  return null;
}

/* ---------- command palette (Ctrl+K) ---------- */
export function CommandPalette({ sections, email, links }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);

  const flash = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 1800);
  };

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  const actions = [
    ...sections.map((s) => ({
      label: `Go to ${s.label}`,
      hint: "Section",
      run: () => go(s.id),
    })),
    {
      label: "Talk to my AI assistant",
      hint: "AI",
      run: () => window.dispatchEvent(new Event(OPEN_ASSISTANT)),
    },
    {
      label: "Download resume",
      hint: "File",
      run: () => {
        const a = document.createElement("a");
        a.href = links.resume;
        a.download = "";
        a.click();
      },
    },
    {
      label: "Copy email address",
      hint: "Copy",
      run: async () => {
        try {
          await navigator.clipboard.writeText(email);
          flash("Email copied");
        } catch {
          flash(email);
        }
      },
    },
    { label: "Send an email", hint: "Open", run: () => (window.location.href = `mailto:${email}`) },
    { label: "Open GitHub", hint: "Link", run: () => window.open(links.github, "_blank", "noopener") },
    { label: "Open LinkedIn", hint: "Link", run: () => window.open(links.linkedin, "_blank", "noopener") },
    {
      label: "Switch theme (dark / light)",
      hint: "Theme",
      run: () => toggleTheme(),
    },
  ];

  const results = actions.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const choose = (a) => {
    setOpen(false);
    setTimeout(() => a.run(), 80);
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[idx]) {
      e.preventDefault();
      choose(results[idx]);
    }
  };

  return (
    <>
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      {open && (
        <div className="palette-wrap" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Quick search">
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setIdx(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Type to jump to a section or run an action..."
              aria-label="Search actions"
            />
            <ul role="listbox">
              {results.length === 0 && <li className="none">No matches</li>}
              {results.map((a, i) => (
                <li key={a.label} role="option" aria-selected={i === idx}>
                  <button
                    type="button"
                    className={i === idx ? "on" : ""}
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => choose(a)}
                  >
                    <span>{a.label}</span>
                    <small>{a.hint}</small>
                  </button>
                </li>
              ))}
            </ul>
            <p className="palette-foot">
              <kbd>↑</kbd> <kbd>↓</kbd> to move, <kbd>Enter</kbd> to select, <kbd>Esc</kbd> to close
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- contact form (opens the visitor's email app) ---------- */
export function ContactForm({ email }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const subject = `Portfolio message from ${name || "a visitor"}`;
    const body = `${msg}\n\n${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <form className="cform spot" onSubmit={submit}>
      <h3>Send a message</h3>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
      </label>
      <label>
        Your email
        <input type="email" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="email" />
      </label>
      <label>
        Message
        <textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} required />
      </label>
      <div className="cform-actions">
        <button type="submit" className="btn primary">Open in email app</button>
        <button type="button" className="btn" onClick={copy}>
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
      <p className="cform-note">This opens your email app with the message filled in, so you can review and send it.</p>
    </form>
  );
}
