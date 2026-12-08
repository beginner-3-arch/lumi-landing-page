"use client";
import { useEffect, useRef, useState } from "react";
import { Mascot, Logo, Arrow, Check } from "./mascot";

export function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: options.margin || "0px 0px 300px 0px", threshold: options.threshold || 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [options.margin, options.threshold]);
  return [ref, inView];
}

export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${className}`} data-shown={inView ? "" : undefined} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Header ---------- */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 3200);
    return () => clearTimeout(t);
  }, [open]);
  return (
    <header className={`sticky top-0 z-50 border-b bg-background transition-colors duration-200 ${scrolled ? "border-black/[0.06]" : "border-transparent"}`}>
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2" aria-label="Lumi home">
          <Logo />
        </a>
        <a
          href="#waitlist"
          onClick={() => window.dispatchEvent(new Event("waitlist-cue"))}
          className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
        >
          Join the waitlist
        </a>
      </nav>
      <div className="pointer-events-none absolute top-0 left-1/2 hidden -translate-x-1/2 sm:block">
        <div
          className="pointer-events-auto relative overflow-hidden bg-notch text-white shadow-[0_18px_40px_-20px_rgba(10,20,40,0.55)] transition-all duration-500 ease-[var(--ease-out)]"
          style={{ width: open ? 300 : 140, height: open ? 64 : 32, borderBottomLeftRadius: open ? 20 : 16, borderBottomRightRadius: open ? 20 : 16 }}
        >
          <Mascot size={20} className={`absolute transition-all duration-500 ${open ? "top-[18px] left-[14px] size-7" : "top-[6px] left-[12px]"}`} />
          <div className={`absolute inset-y-0 right-3 left-[52px] flex items-center justify-between gap-2 transition-[opacity,filter] duration-300 ${open ? "opacity-100 blur-0 delay-200" : "pointer-events-none opacity-0 blur-[4px]"}`}>
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-[13px] font-medium">Join the waitlist?</p>
              <p className="truncate text-[11px] text-white/50">Be first in line</p>
            </div>
            <a
              href="#waitlist"
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                window.dispatchEvent(new Event("waitlist-cue"));
              }}
              className="relative z-10 shrink-0 rounded-full bg-alfred px-3.5 py-1.5 text-xs font-medium text-notch transition-transform duration-150 hover:bg-alfred-deep active:scale-[0.97]"
            >
              Join
            </a>
          </div>
          <button type="button" aria-label="Open Lumi" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="absolute inset-0 cursor-pointer" />
        </div>
      </div>
    </header>
  );
}

/* ---------- Waitlist form ---------- */
export function Waitlist({ id, className = "" }) {
  const [state, setState] = useState("idle");
  const [cue, setCue] = useState(0);
  const inputRef = useRef(null);
  useEffect(() => {
    if (id !== "waitlist-email") return;
    const on = () => {
      setCue((c) => c + 1);
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 500);
    };
    window.addEventListener("waitlist-cue", on);
    return () => window.removeEventListener("waitlist-cue", on);
  }, [id]);
  useEffect(() => {
    if (!cue) return;
    const t = setTimeout(() => setCue(0), 1500);
    return () => clearTimeout(t);
  }, [cue]);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("company")) return; // honeypot: bots fill the hidden field
    // shortcut: no backend in this rebuild, the address is not sent anywhere; wire to a real list before launch.
    setState("sending");
    setTimeout(() => setState("done"), 600);
  }

  return (
    <div data-waitlist="true" data-cue={cue ? "" : undefined} key={cue} className={`relative w-full max-w-md ${className}`}>
      <div className="relative h-12 w-full overflow-hidden rounded-full bg-white shadow-[0_8px_30px_-12px_rgba(20,30,60,0.25)] ring-1 ring-black/[0.06] focus-within:ring-2 focus-within:ring-alfred/60">
        <form onSubmit={submit} className="flex h-full w-full items-center gap-1 p-1 pl-5">
          <label htmlFor={id} className="sr-only">Email address</label>
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" name="company" />
          <input
            ref={inputRef}
            id={id}
            type="email"
            required
            autoComplete="email"
            placeholder="you@university.edu"
            disabled={state === "done"}
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
            name="email"
          />
          <button
            type="submit"
            disabled={state !== "idle"}
            className="group inline-flex h-full min-w-[158px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-primary/85 active:scale-[0.97] disabled:opacity-70"
          >
            {state === "done" ? (
              <span className="inline-flex items-center gap-1.5">
                You're on the list <Check className="size-3.5" />
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                Join the waitlist <Arrow className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            )}
          </button>
        </form>
      </div>
      <span aria-hidden="true" className="waitlist-ring pointer-events-none absolute inset-x-0 top-0 h-12 rounded-full" />
      <svg aria-hidden="true" viewBox="0 0 24 24" className="waitlist-arrow pointer-events-none absolute -top-9 left-1/2 size-6 -translate-x-1/2 text-alfred" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 3v16M6 13l6 6 6-6" />
      </svg>
    </div>
  );
}

/* ---------- A fixed-size drawing scaled to fit its column ---------- */
export function Scaled({ w, h, className = "", children, visibleOnScale = true }) {
  const ref = useRef(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div className="absolute top-0 left-0" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "left top", visibility: scale || !visibleOnScale ? "visible" : "hidden" }}>
        {children}
      </div>
    </div>
  );
}

/* ---------- "Always on" steps ---------- */
const NOTICES = [
  { icon: "cal", title: "MAT 204 · Problem set due 5 PM", app: "Planner", color: "bg-[#ff5f57]" },
  { icon: "mail", title: "INF1 103 · Recursion lab", app: "Priority #1", color: "bg-gradient-to-b from-[#f8cf6b] to-[#e09f1f]", focus: true },
  { icon: "hash", title: "Lo-fi Study Beats", app: "Spotify", color: "bg-[#7c5cff]" },
];

function Glyph({ kind }) {
  const p = { cal: "M3 5h10v8H3zM3 7.5h10M6 3.5v2.5M10 3.5v2.5", mail: "M2.5 4.5h11v7h-11zM2.5 5l5.5 4 5.5-4", hash: "M6 3l-1 10M11 3l-1 10M3.5 6.5h10M3 10h10" }[kind];
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={p} />
    </svg>
  );
}

function NoticeList() {
  return (
    <ul className="flex w-full flex-col gap-1.5">
      {NOTICES.map((n) => (
        <li
          key={n.title}
          className={`flex items-center gap-3 rounded-2xl bg-white p-2.5 text-left shadow-sm ${n.focus ? "shadow-[0_16px_36px_-16px_rgba(20,40,80,0.4)] ring-2 ring-alfred" : "ring-1 ring-black/[0.05]"}`}
          style={{ opacity: n.focus ? 1 : 0.45, transform: n.focus ? "scale(1.03)" : "none" }}
        >
          <span className={`flex size-8 shrink-0 items-center justify-center rounded-[9px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${n.color}`}>
            <Glyph kind={n.icon} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-[13px] font-semibold">{n.title}</p>
              <span className="shrink-0 text-[11px] text-muted-foreground">{n.app}</span>
            </div>
            {n.focus && (
              <p className="mt-0.5 text-[13px] leading-snug text-foreground/75">
                Three daily priorities ready — start a{" "}
                <span className="rounded-[4px] bg-[rgba(245,190,79,0.28)] px-0.5 font-medium text-foreground">25 min block</span>?
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function DecideCard() {
  return (
    <div className="w-full rounded-2xl bg-white/95 p-4 text-left shadow-[0_18px_40px_-16px_rgba(20,40,80,0.3)] ring-1 ring-black/[0.05]">
      <p className="text-[13px] font-semibold">How did the focus block go?</p>
      <ul className="mt-3 space-y-2">
        {["Quiet timer keeps you on one task", "Stuck? One hint from your screen", "Never gives away the full answer"].map((t) => (
          <li key={t} className="flex items-center gap-2.5 text-[13px] text-foreground/80">
            <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-alfred text-white">
              <Check />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-alfred px-3 py-1 text-[12px] font-medium text-white">Still going · Wrap up</div>
    </div>
  );
}

function DraftCard() {
  return (
    <div className="w-full rounded-2xl bg-white p-4 text-left shadow-[0_18px_40px_-16px_rgba(20,40,80,0.3)] ring-1 ring-black/[0.06]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[12px] text-muted-foreground">
          Match for <span className="font-medium text-foreground">INF1 103</span>
        </p>
        <span className="flex items-center gap-1 text-[11px] font-medium text-alfred-deep">
          <Mascot size={14} />
          Buddy
        </span>
      </div>
      <p className="mt-2.5 min-h-[4.25rem] text-[14px] leading-relaxed text-foreground/85">Andi · Computer Science · Same recursion lab, free Thursday at 19:00. Want to study together?</p>
    </div>
  );
}

function AskCard() {
  return (
    <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#f7f3ea] to-white ring-1 ring-black/[0.06]">
      <div className="absolute inset-x-0 top-0 h-5 bg-white/60" />
      <div className="absolute inset-x-0 top-0 flex justify-center">
        <div className="overflow-hidden rounded-b-[20px] bg-notch text-white" style={{ width: 270, height: 74 }}>
          <div className="flex h-[74px] items-center gap-2.5 px-3.5 pt-1">
            <Mascot size={30} />
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-[12px] font-medium">Study with Andi?</p>
              <p className="truncate text-[10px] text-white/50">Thu 19:00 · INF1 103</p>
            </div>
            <span className="flex h-7 min-w-14 items-center justify-center rounded-full bg-alfred px-3 text-[11px] font-medium">Book</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  { title: "Plans", mood: "awake", text: "Lumi draws three daily priorities from your deadlines and classes, so every session starts clear.", Visual: NoticeList },
  { title: "Focuses", mood: "alert", text: "A distraction-free Pomodoro timer stays quiet while you work, offering one single hint when you're stuck.", Visual: DecideCard },
  { title: "Matches", mood: "look", text: "When a course gets tough, Lumi pairs you with a compatible classmate—only when you ask.", Visual: DraftCard },
  { title: "Connects", mood: "alert", text: "A compact card slides down from the notch. Book the study slot, open peer chat, or keep working.", Visual: AskCard },
];

export function Steps() {
  const [active, setActive] = useState(0);
  const moved = useRef(false);
  if (active !== 0) moved.current = true;
  const listRef = useRef(null);
  useEffect(() => {
    const items = [...listRef.current.querySelectorAll("[data-step]")];
    const on = () => {
      const mid = window.innerHeight / 2;
      let best = 0, dist = Infinity;
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const Current = STEPS[active].Visual;
  return (
    <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-[1fr_1fr] md:gap-20">
      <div className="hidden md:block">
        <div className="sticky top-28 flex flex-col items-center rounded-[36px] bg-alfred-tint px-10 pt-12 pb-10">
          <Mascot size={144} mood={STEPS[active].mood} />
          <div className="mt-8 flex h-48 w-full max-w-sm items-center">
            <div key={active} className={`w-full ${moved.current ? "animate-[step-in_0.35s_var(--ease-out)]" : ""}`}>
              <Current />
            </div>
          </div>
        </div>
      </div>
      <ol ref={listRef} className="mx-auto flex w-full max-w-sm flex-col gap-14 md:max-w-none md:gap-0">
        {STEPS.map((s, i) => (
          <li key={s.title} data-step={i} className={`transition-opacity duration-300 md:flex md:min-h-[46vh] md:flex-col md:justify-center ${active === i ? "" : "md:opacity-35"}`}>
            <div className="flex items-center gap-4">
              <Mascot size={56} mood={s.mood} className="md:hidden" />
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mt-3 font-display text-5xl sm:text-6xl">{s.title}</h3>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground sm:text-lg">{s.text}</p>
            <div className="mt-6 max-w-sm md:hidden">
              <s.Visual />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- Scenario notch that slides out when the card scrolls in ---------- */
export function ScenarioCard({ wide, title, text, children, notch, notchCenter, notchDarkBtn, delay = 0 }) {
  const [ref, inView] = useInView({ margin: "0px" });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setOpen(true), 500 + delay);
    return () => clearTimeout(t);
  }, [inView, delay]);
  return (
    <article ref={ref} className={`reveal flex flex-col rounded-[28px] bg-card p-3 ring-1 ring-black/[0.05] ${wide ? "lg:col-span-2" : ""}`} data-shown={inView ? "" : undefined} style={{ transitionDelay: `${delay}ms` }}>
      <div className="relative h-64 overflow-hidden rounded-[16px] bg-[linear-gradient(160deg,#e8f1ff,#f6efe2)] sm:h-72">
        <div className={`absolute top-6 bottom-0 inset-x-6 ${wide ? "sm:inset-x-[14%]" : ""}`}>{children}</div>
      </div>
      <div className="px-4 pt-5 pb-4 text-left">
        <h3 className="font-display text-2xl leading-tight">{title}</h3>
        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </article>
  );
}

/* ---------- "Your Thursday" ---------- */
const OFFERS = { 9: ["11:15", "3 daily priorities set for INF1 103"], 31: ["4:30", "25 min Pomodoro block completed"], 47: ["11:02", "Single hint & Andi match for recursion"] };

export function DayCard() {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} data-play={inView ? "" : undefined} className="rounded-[28px] bg-card p-6 ring-1 ring-black/[0.05] sm:p-8">
      <div className="flex items-baseline justify-between text-xs text-muted-foreground">
        <span>Your Thursday</span>
        <span>
          <span className="font-medium text-alfred">3</span> check-ins out of <span className="font-medium text-foreground">56</span> study moments
        </span>
      </div>
      <div className="mt-6 grid grid-flow-col grid-cols-[repeat(14,minmax(0,1fr))] grid-rows-4 gap-2">
        {Array.from({ length: 56 }, (_, i) =>
          OFFERS[i] ? (
            <span key={i} style={{ "--i": i }} className="day-offer flex aspect-square items-center justify-center rounded-full bg-alfred-tint ring-2 ring-alfred">
              <Mascot size={14} />
            </span>
          ) : (
            <span key={i} style={{ "--i": i }} className="day-dot m-auto size-2 rounded-full bg-foreground/15" />
          )
        )}
      </div>
      <div className="mt-5 flex justify-between font-mono text-[11px] text-muted-foreground">
        <span>9 AM</span>
        <span>4 PM</span>
        <span>11 PM</span>
      </div>
      <ul className="mt-6 space-y-2 border-t border-border pt-5">
        {Object.entries(OFFERS).map(([i, [t, label]]) => (
          <li key={i} style={{ "--i": i }} className="day-offer flex items-baseline gap-3 text-sm">
            <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{t}</span>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Privacy diagram ---------- */
function Switch({ on, setOn }) {
  return (
    <div className="relative z-10 flex items-center">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Lumi is active"
        onClick={() => setOn(!on)}
        className={`relative h-[26px] w-[44px] shrink-0 rounded-full shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)] ring-4 ring-background outline-none transition-colors duration-200 ease-[var(--ease-out)] focus-visible:ring-alfred/40 ${on ? "bg-alfred" : "bg-black/20"}`}
      >
        <span className={`absolute top-[2px] left-[2px] size-[22px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform duration-200 ease-[var(--ease-out)] ${on ? "translate-x-[18px]" : ""}`} />
      </button>
      <span className="absolute left-full ml-3 text-[12px] font-medium whitespace-nowrap text-muted-foreground">⌃⌥Space</span>
    </div>
  );
}

const SOURCES = [
  { label: "Courses", ok: true, w: 120 },
  { label: "Calendar", ok: true, w: 120 },
  { label: "Private chats", ok: false, w: 128 },
  { label: "Banking", ok: false, w: 104 },
  { label: "Incognito", ok: false, w: 92 },
];

function Lock() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 015 0v2" />
    </svg>
  );
}

function Pill({ on, className = "", style }) {
  return (
    <div className={`flex h-11 items-center gap-2 rounded-full bg-notch py-1.5 pr-1.5 pl-2.5 text-[13px] text-white transition-opacity duration-200 ${on ? "" : "opacity-40"} ${className}`} style={style}>
      <Mascot size={22} />
      <span className="min-w-0 flex-1 truncate">{on ? "Book Andi Thu?" : "Paused"}</span>
      <button type="button" disabled={!on} className="h-8 shrink-0 rounded-full bg-alfred px-3.5 text-[12px] font-semibold outline-none transition-[background-color,transform] duration-150 hover:bg-alfred-deep focus-visible:ring-2 focus-visible:ring-white/70 active:scale-[0.96] disabled:cursor-not-allowed">
        Book
      </button>
    </div>
  );
}

function Tiles({ className = "", style }) {
  return (
    <div className={`flex items-center justify-center gap-2 rounded-2xl bg-background/80 ring-1 ring-black/[0.06] ${className}`} style={style}>
      {["M4 6h12v8H4zM4 7l6 4 6-4", "M5 4h10v12H5zM8 4v12M5 8h3M5 12h3"].map((d) => (
        <span key={d} className="relative flex size-11 items-center justify-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]">
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="var(--alfred)" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
          </svg>
        </span>
      ))}
    </div>
  );
}

const Dots = () => (
  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_78%)]" />
);

function Box({ on, children, className = "", style }) {
  return (
    <div className={`flex h-10 items-center justify-center rounded-xl px-4 text-[14px] font-medium transition-colors duration-300 ${on ? "bg-alfred text-white" : "bg-muted text-muted-foreground"} ${className}`} style={style}>
      {children}
    </div>
  );
}

function Stage({ shown, delay, children }) {
  return (
    <div className="pointer-events-none absolute inset-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out)] [&>*]:pointer-events-auto" style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(4px)", transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function PrivacyDiagram() {
  const [on, setOn] = useState(true);
  const [ref, inView] = useInView({ margin: "0px", threshold: 0.4 });
  const Vline = ({ h }) => (
    <svg className="absolute left-1/2 h-full w-2 -translate-x-1/2" viewBox={`0 0 8 ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="wire" d={`M4 0V${h}`} stroke="var(--alfred)" strokeWidth="1.5" fill="none" />
    </svg>
  );
  let x = 216;
  return (
    <div ref={ref} data-off={on ? undefined : ""}>
      <div className="mx-auto mt-14 hidden max-w-5xl md:block">
        <Scaled w={1040} h={600}>
          <div className="absolute inset-0">
            <Dots />
            <svg className="absolute inset-0 transition-opacity duration-700" style={{ opacity: inView ? 1 : 0 }} width="1040" height="600" fill="none" aria-hidden="true">
              <path className="wire" d="M276 94V193M300 193V226M300 266V330H456M584 330H640M840 330H880M520 394V450" stroke="var(--alfred)" strokeWidth="1.5" />
              <path d="M544 94V120M664 94V120M782 94V120" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" strokeDasharray="2 4" />
              <path d="M538 126l12-12M550 126l-12-12M658 126l12-12M670 126l-12-12M776 126l12-12M788 126l-12-12" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
            <Stage shown={inView} delay={0}>
              <div className="absolute rounded-2xl bg-background/80 ring-1 ring-black/[0.06]" style={{ left: 200, top: 36, width: 640, height: 72 }} />
              {SOURCES.map((s) => {
                const left = x;
                x += s.w + 12;
                return (
                  <div key={s.label} className={`absolute flex items-center justify-center gap-1.5 rounded-xl text-[13px] font-medium ${s.ok ? "bg-white text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]" : "border border-dashed border-black/[0.16] text-muted-foreground/70"}`} style={{ left, top: 50, width: s.w, height: 44 }}>
                    {!s.ok && <Lock />}
                    {s.label}
                  </div>
                );
              })}
            </Stage>
            <Stage shown={inView} delay={150}>
              <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: 300, top: 193 }}>
                <Switch on={on} setOn={setOn} />
              </div>
            </Stage>
            <Stage shown={inView} delay={300}>
              <Box on={on} className="absolute" style={{ left: 215, top: 226, width: 170 }}>Scoped to study context</Box>
              <div className="absolute text-center text-[12px] leading-tight text-muted-foreground" style={{ left: 316, top: 306, width: 136 }}>Hints & matches</div>
            </Stage>
            <Stage shown={inView} delay={450}>
              <div className="absolute flex flex-col items-center justify-center gap-1.5 rounded-[28px] bg-notch text-white shadow-[0_24px_50px_-20px_rgba(10,20,40,0.55)]" style={{ left: 456, top: 266, width: 128, height: 128 }}>
                <Mascot size={48} mood={on ? "awake" : "sleepy"} />
                <span className="text-[13px] font-semibold tracking-tight">{on ? "Lumi" : "Paused"}</span>
              </div>
            </Stage>
            <Stage shown={inView} delay={600}>
              <Pill on={on} className="absolute" style={{ left: 640, top: 308, width: 200 }} />
            </Stage>
            <Stage shown={inView} delay={750}>
              <Tiles className="absolute" style={{ left: 880, top: 296, width: 128, height: 68 }} />
            </Stage>
            <Stage shown={inView} delay={900}>
              <Box on={on} className="absolute" style={{ left: 405, top: 450, width: 230 }}>No personal info leaked</Box>
            </Stage>
          </div>
        </Scaled>
      </div>

      <div className={`reveal mx-auto mt-14 max-w-5xl md:hidden`} data-shown={inView ? "" : undefined}>
        <div className="relative py-6">
          <Dots />
          <div className="relative flex flex-col items-center">
            <div className="flex w-full flex-wrap justify-center gap-1.5 rounded-2xl bg-background/80 p-2 ring-1 ring-black/[0.06]">
              {SOURCES.map((s) => (
                <span key={s.label} className={`flex h-9 items-center gap-1.5 rounded-xl px-3 text-[13px] font-medium ${s.ok ? "bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]" : "border border-dashed border-black/[0.16] text-muted-foreground/70"}`}>
                  {!s.ok && <Lock />}
                  {s.label}
                </span>
              ))}
            </div>
            <div className="relative flex h-20 w-full justify-center">
              <Vline h={80} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Switch on={on} setOn={setOn} />
              </div>
            </div>
            <Box on={on}>Scoped to study context</Box>
            <div className="relative flex h-12 w-full justify-center">
              <Vline h={48} />
              <span className="absolute top-1/2 left-1/2 ml-3 -translate-y-1/2 text-[12px] whitespace-nowrap text-muted-foreground">Hints & matches</span>
            </div>
            <div className="flex size-28 flex-col items-center justify-center gap-1 rounded-[26px] bg-notch text-white shadow-[0_20px_40px_-18px_rgba(10,20,40,0.55)]">
              <Mascot size={44} mood={on ? "awake" : "sleepy"} />
              <span className="text-[13px] font-semibold">{on ? "Lumi" : "Paused"}</span>
            </div>
            <div className="relative flex h-12 w-full justify-center"><Vline h={48} /></div>
            <Box on={on}>No personal info leaked</Box>
            <div className="relative flex h-12 w-full justify-center"><Vline h={48} /></div>
            <Pill on={on} className="relative w-full max-w-[260px]" />
            <div className="relative flex h-12 w-full justify-center"><Vline h={48} /></div>
            <Tiles className="p-2.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- FAQ accordion (one open at a time) ---------- */
export function Faq({ items }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="flex w-full flex-col border-t">
      {items.map(([q, a], i) => (
        <div key={q} className="border-b">
          <h3 className="flex">
            <button
              type="button"
              id={`faq-q-${i}`}
              aria-expanded={open === i}
              aria-controls={`faq-a-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="relative flex flex-1 items-start justify-between rounded-lg border border-transparent py-5 text-left text-base font-medium transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {q}
              <svg viewBox="0 0 16 16" className={`ml-auto size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </button>
          </h3>
          <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-panel" data-open={open === i ? "" : undefined}>
            <div className="overflow-hidden">
              <p className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Team card ---------- */
export function TeamCard({ name, line, image, delay }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className="reveal" data-shown={inView ? "" : undefined} style={{ transitionDelay: `${delay}ms` }}>
      <div className="group text-left">
        <div className="relative aspect-square overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#e8f1ff,#f6efe2)] ring-1 ring-black/[0.05]">
          <img
            alt={name}
            src={image}
            className="absolute inset-0 size-full object-cover grayscale transition-[filter] duration-300 ease-[var(--ease-out)] group-hover:grayscale-0"
          />
          <div className="absolute inset-x-0 top-0 flex justify-center">
            <div
              className="flex max-w-[94%] items-center gap-1.5 rounded-b-2xl bg-notch py-1.5 pr-3 pl-2 text-white shadow-[0_12px_24px_-12px_rgba(10,20,40,0.6)] transition-[opacity,transform] duration-500 ease-[var(--ease-out)] sm:gap-2"
              style={{ transformOrigin: "50% 0%", opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(-12px) scale(0.92)", transitionDelay: `${delay + 400}ms` }}
            >
              <Mascot size={20} />
              <p className="text-[11px] leading-snug transition-[opacity,filter] duration-500 sm:text-xs" style={{ opacity: inView ? 1 : 0, filter: inView ? "blur(0px)" : "blur(3px)", transitionDelay: `${delay + 650}ms` }}>
                {line}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 pl-1 pr-0">
          <h3 className="min-w-0 truncate text-[15px] font-semibold tracking-tight">{name}</h3>
          <a href="#team" aria-label={`${name} profile`} className="shrink-0 rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground">
            <svg viewBox="0 0 18 16" className="h-4 w-[18px]" fill="currentColor" aria-hidden="true">
              <path d="M1.5 2.5A1.5 1.5 0 013 1h12a1.5 1.5 0 011.5 1.5v11A1.5 1.5 0 0115 15H3a1.5 1.5 0 01-1.5-1.5zM5 6v6h2V6zm1-3a1 1 0 100 2 1 1 0 000-2zm2.5 3v6h2V9a1 1 0 012 0v3h2V8.5A2.5 2.5 0 0010 7.3V6z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
