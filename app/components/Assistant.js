"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { answer, greeting, suggestions } from "../../lib/assistant";
import { profile } from "../../lib/data";

const OPEN_EVENT = "open-assistant";

// Button used anywhere on the page to open the assistant.
export function TalkButton({ children, className = "btn primary" }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {children}
    </button>
  );
}

function Avatar({ photo, speaking, size = 44 }) {
  return (
    <span
      className={`avatar${speaking ? " speaking" : ""}`}
      style={{ "--size": `${size}px` }}
      aria-hidden="true"
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/photo.jpg" alt="" />
      ) : (
        <b>DV</b>
      )}
    </span>
  );
}

function Wave({ active }) {
  return (
    <span className={`wave${active ? " on" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function Assistant({ photo = false }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [canSpeak, setCanSpeak] = useState(false);
  const [canListen, setCanListen] = useState(false);
  const [chips, setChips] = useState(suggestions);

  const logRef = useRef(null);
  const typingTimer = useRef(null);
  const speakToken = useRef(0);
  const recogRef = useRef(null);
  const started = useRef(false);
  const voiceOnRef = useRef(true);
  const idRef = useRef(0);

  useEffect(() => {
    voiceOnRef.current = voiceOn;
  }, [voiceOn]);

  // feature detection
  useEffect(() => {
    setCanSpeak("speechSynthesis" in window);
    setCanListen(
      Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      clearInterval(typingTimer.current);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      recogRef.current?.abort?.();
    };
  }, []);

  const stopSpeaking = useCallback(() => {
    speakToken.current += 1;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text) => {
    if (!("speechSynthesis" in window) || !voiceOnRef.current) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const token = ++speakToken.current;

    const voices = synth.getVoices();
    const english = voices.filter((v) => /^en/i.test(v.lang));
    const pick =
      english.find((v) => /en[-_]IN/i.test(v.lang) && /female|heera|neerja|veena|google/i.test(v.name)) ||
      english.find((v) => /en[-_]IN/i.test(v.lang)) ||
      english.find((v) => /female|zira|samantha|aria|jenny|google uk english female/i.test(v.name)) ||
      english[0];

    // long text is spoken in sentence chunks; some browsers cut off long utterances
    const chunks = text.match(/[^.!?]+[.!?]*/g)?.map((s) => s.trim()).filter(Boolean) || [text];
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      if (pick) {
        u.voice = pick;
        u.lang = pick.lang;
      } else {
        u.lang = "en-IN";
      }
      u.rate = 1;
      u.pitch = 1.05;
      if (i === 0) {
        u.onstart = () => {
          if (token === speakToken.current) setSpeaking(true);
        };
      }
      if (i === chunks.length - 1) {
        const done = () => {
          if (token === speakToken.current) setSpeaking(false);
        };
        u.onend = done;
        u.onerror = done;
      }
      synth.speak(u);
    });
  }, []);

  const addMessage = useCallback((msg) => {
    const id = ++idRef.current;
    setMessages((m) => [...m, { id, ...msg }]);
    return id;
  }, []);

  const say = useCallback(
    (reply) => {
      clearInterval(typingTimer.current);
      const id = addMessage({ role: "bot", text: "", extra: null });
      const words = reply.text.split(" ");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finish = () =>
        setMessages((m) =>
          m.map((x) =>
            x.id === id
              ? { ...x, text: reply.text, extra: { scrollTo: reply.scrollTo, action: reply.action } }
              : x
          )
        );
      speak(reply.text);
      setChips(reply.chips && reply.chips.length ? reply.chips : suggestions);
      if (reduce) {
        finish();
        return;
      }
      let n = 0;
      typingTimer.current = setInterval(() => {
        n += 2;
        if (n >= words.length) {
          clearInterval(typingTimer.current);
          finish();
        } else {
          const partial = words.slice(0, n).join(" ");
          setMessages((m) => m.map((x) => (x.id === id ? { ...x, text: partial } : x)));
        }
      }, 55);
    },
    [addMessage, speak]
  );

  const send = useCallback(
    (text) => {
      const q = (text ?? "").trim();
      if (!q) return;
      addMessage({ role: "user", text: q });
      setInput("");
      say(answer(q));
    },
    [addMessage, say]
  );

  const openPanel = useCallback(() => {
    setOpen(true);
    if (!started.current) {
      started.current = true;
      say({ text: greeting, chips: suggestions });
    }
  }, [say]);

  const closePanel = useCallback(() => {
    setOpen(false);
    stopSpeaking();
    recogRef.current?.abort?.();
    setListening(false);
  }, [stopSpeaking]);

  useEffect(() => {
    const handler = () => openPanel();
    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
  }, [openPanel]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && closePanel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closePanel]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const toggleVoice = () => {
    if (voiceOn) stopSpeaking();
    setVoiceOn((v) => !v);
  };

  const toggleMic = () => {
    if (listening) {
      recogRef.current?.stop?.();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    stopSpeaking();
    const r = new SR();
    r.lang = "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onstart = () => setListening(true);
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    r.onresult = (e) => {
      const t = e.results?.[0]?.[0]?.transcript;
      if (t) send(t);
    };
    recogRef.current = r;
    try {
      r.start();
    } catch {
      setListening(false);
    }
  };

  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (window.matchMedia("(max-width: 700px)").matches) setOpen(false);
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          className="launcher"
          onClick={openPanel}
          aria-label="Open the AI assistant"
        >
          <Avatar photo={photo} speaking={false} size={40} />
          <span className="launcher-text">
            <b>Ask my AI</b>
            <small>Chat or talk</small>
          </span>
        </button>
      )}

      {open && (
        <section className="panel" role="dialog" aria-label="AI assistant">
          <header className="panel-head">
            <Avatar photo={photo} speaking={speaking} size={46} />
            <div className="panel-title">
              <b>{profile.name.split(" ")[0]}&apos;s AI assistant</b>
              <span className="status">
                {listening ? "Listening..." : speaking ? "Speaking..." : "Online"}
                <Wave active={speaking || listening} />
              </span>
            </div>
            {canSpeak && (
              <button
                type="button"
                className="icon-btn"
                onClick={toggleVoice}
                aria-pressed={voiceOn}
                aria-label={voiceOn ? "Turn voice off" : "Turn voice on"}
                title={voiceOn ? "Voice on" : "Voice off"}
              >
                {voiceOn ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/></svg>
                )}
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              onClick={closePanel}
              aria-label="Close assistant"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </header>

          <div className="log" ref={logRef} role="log" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.role}`}>
                <p>{m.text || " "}</p>
                {m.extra?.scrollTo && (
                  <button
                    type="button"
                    className="msg-link"
                    onClick={() => jump(m.extra.scrollTo)}
                  >
                    Show this on the page
                  </button>
                )}
                {m.extra?.action === "resume" && (
                  <a className="msg-link" href={profile.links.resume} download>
                    Download resume
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="chips" aria-label="Suggested questions">
            {chips.map((c) => (
              <button type="button" key={c} onClick={() => send(c)}>
                {c}
              </button>
            ))}
          </div>

          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <label className="sr" htmlFor="ask-input">
              Ask a question
            </label>
            <input
              id="ask-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? "Listening..." : "Ask about her projects, skills..."}
              autoComplete="off"
            />
            {canListen && (
              <button
                type="button"
                className={`icon-btn mic${listening ? " live" : ""}`}
                onClick={toggleMic}
                aria-pressed={listening}
                aria-label={listening ? "Stop listening" : "Speak your question"}
                title="Speak your question"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
              </button>
            )}
            <button type="submit" className="send" disabled={!input.trim()}>
              Send
            </button>
          </form>
        </section>
      )}
    </>
  );
}
