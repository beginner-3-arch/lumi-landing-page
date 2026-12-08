import { Mascot, Logo } from "@/components/mascot";
import { Header, Waitlist, Reveal, Scaled, Steps, ScenarioCard, DayCard, PrivacyDiagram, Faq, TeamCard } from "@/components/client";

const H2 = "font-display text-4xl leading-[1.02] sm:text-6xl";
const LEAD = "text-base leading-relaxed text-muted-foreground sm:text-lg";

// Painted-style stand-ins for the original's landscape pictures
const HERO_SKY =
  "radial-gradient(22% 4% at 10% 75%, rgba(246,244,238,.9), transparent 70%), radial-gradient(26% 4% at 88% 76%, rgba(246,244,238,.85), transparent 70%), radial-gradient(18% 5% at 4% 92%, #ccd3b6, transparent 70%), radial-gradient(16% 5% at 97% 91%, #c2d7c7, transparent 70%), linear-gradient(to bottom, #fcf9f1 0%, #fdf5ea 41%, #f4f1eb 52%, #dfedef 63%, #d6ebf1 68%, #dbebef 72%, #e3ecec 76%, #b8dcee 80%, #b2daec 84%, #cfe5ea 88%, #d6dfca 91%, #dadec8 93%, #f1eedb 96%, #fcf9f1 100%)";
const CTA_SKY =
  "radial-gradient(14% 7% at 2% 74%, #f3d1bd, transparent 70%), radial-gradient(14% 7% at 98% 76%, #f1d2ba, transparent 70%), radial-gradient(14% 6% at 1% 88%, #87907e, transparent 70%), radial-gradient(10% 6% at 99% 88%, #c7a37a, transparent 70%), linear-gradient(to bottom, #fcf9f1 0%, #fbf5ea 45%, #fbf4e8 65%, #fde4cc 76%, #fde1cd 84%, #d8dadb 89%, #eeebe0 95%, #fcf9f1 100%)";

function Squiggle({ className, d = "M2 10 C 120 4, 300 2, 466 6" }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 468 14" preserveAspectRatio="none" fill="none">
      <path d={d} stroke="var(--alfred)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Window({ dark, label, children }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-t-xl shadow-[0_18px_40px_-16px_rgba(20,40,80,0.35)] ring-1 ${dark ? "bg-[#16181d] ring-white/10" : "bg-white ring-black/[0.06]"}`}>
      <div className="flex h-7 shrink-0 items-center gap-1.5 px-3">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className={`ml-2 text-[10px] font-medium ${dark ? "text-white/40" : "text-black/40"}`}>{label}</span>
      </div>
      <div className="min-h-0 flex-1 px-4 pt-2 pb-4 text-left">{children}</div>
    </div>
  );
}

const FAQ = [
  ["What is Lumi?", "Lumi is a floating desktop notch companion for university students. It unites study planning, Pomodoro focus timers, Spotify playback, single-hint AI help, and subject-matched study peers in one quiet bar."],
  ["How does campus matchmaking work?", "Lumi matches you with classmates in the same course or with complementary technical skills, and only suggests a buddy when you ask—so shared goals stop staying hidden across campus."],
  ["Will the AI just give away assignment answers?", "No. When you're stuck, Lumi reads your study context and offers a single contextual hint from your screen—never the full solution."],
  ["What can Lumi do inside the notch?", "Lumi pulls three daily priorities from your deadlines, organizes your planner calendar, runs distraction-free Pomodoro sessions, detects live Spotify study tracks, and opens peer chat or study bookings in seconds."],
  ["Is Lumi live for students yet?", "Lumi is currently at the prototype stage with complete notch UI flows across onboarding, planner, focus, buddy booking, and Spotify. Student usability testing is our immediate next step."],
  ["When can I try it?", "Join the waitlist with your email and we'll invite you as campus usability testing and the functional MVP roll out."],
];

const TEAM = [
  ["M. Rion Asari", "11 PM. Check base case?", "/team/rion.jpg"],
  ["M. Khalid Al Hadad", "2 of 3 blocks done. Break?", "/team/hadad.jpg"],
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: HERO_SKY }} />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-background via-background/70 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-10 bg-gradient-to-b from-transparent to-background" />
          <div aria-hidden="true" className="absolute top-[60px] left-1/2 hidden sm:block">
            <svg className="absolute overflow-visible" width="1" height="1" fill="none">
              <path d="M186 -6 C 192 -26, 178 -44, 156 -52" stroke="#f5be4f" strokeWidth="2" strokeLinecap="round" />
              <path d="M156 -52 l 3 10 M156 -52 l 10 -2" stroke="#f5be4f" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="hand absolute top-0 left-[160px] text-[20px] font-semibold whitespace-nowrap text-[#f5be4f]">it lives up here</span>
          </div>
          <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24 sm:pb-28">
            <Reveal>
              <h1 className="mx-auto max-w-3xl font-display text-5xl leading-[0.98] sm:text-7xl md:text-[84px]">
                Meet{" "}
                <span className="relative inline-block">
                  <em className="text-[#f5be4f] not-italic">Lumi.</em>
                  <svg aria-hidden="true" className="absolute -top-[14%] -left-[6%] h-[132%] w-[114%] overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
                    <path d="M8 30 C 30 2, 92 0, 98 34 C 104 70, 60 104, 20 94 C 0 88, -2 60, 10 42" stroke="#f5be4f" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>
              <p className={`mx-auto mt-6 max-w-xl ${LEAD}`}>A floating desktop notch that unites study planning, focus sessions, single-hint AI help, and campus matchmaking—so students plan, study, and find peers without leaving their screen.</p>
              <div id="waitlist" className="mt-8 flex scroll-mt-24 justify-center">
                <Waitlist id="waitlist-email" />
              </div>
            </Reveal>
            <Reveal className="mt-16 sm:mt-20" delay={150}>
              <div className="relative mx-auto w-full max-w-4xl" role="img" aria-label="Lumi offering a single study hint and buddy match from the desktop notch">
                <Scaled w={896} h={526}>
                  <div className="absolute inset-0 overflow-hidden rounded-[34px] border-[12px] border-notch bg-[#f4f1ea] shadow-[0_40px_80px_-30px_rgba(20,30,60,0.35)]">
                    <div className="flex h-7 items-center justify-between px-4 text-[11px] font-medium text-black/60">
                      <div className="flex gap-3">
                        <span className="font-semibold text-black/80">Study IDE</span>
                        <span>File</span>
                        <span>Edit</span>
                        <span>View</span>
                      </div>
                      <span>Thu 11:02 PM</span>
                    </div>
                    <div className="absolute inset-x-[5%] top-[14%] bottom-[7%] flex overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.18)]">
                      <div className="flex w-[32%] flex-col border-r border-black/[0.06] bg-[#faf9f6]">
                        <div className="flex gap-1.5 p-3">
                          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                          <span className="size-2.5 rounded-full bg-[#febc2e]" />
                          <span className="size-2.5 rounded-full bg-[#28c840]" />
                        </div>
                        {[["INF1 103 · Recursion", "Due Friday · 11:59 PM"], ["MAT 204 · Problem set", "3 items left"], ["CS Study Group", "Andi · Thu 19:00"], ["Spotify · Lo-fi", "Midnight Study Set"]].map(([a, b], i) => (
                          <div key={a} className={`mx-2 mb-1 rounded-lg px-3 py-2 ${i === 0 ? "bg-alfred-tint" : ""}`}>
                            <p className="text-[11px] font-semibold text-black/80">{a}</p>
                            <p className="truncate text-[10px] text-black/50">{b}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex-1 p-7 text-left">
                        <p className="text-[11px] text-black/45">Rina · 2nd-year Computer Science · INF1 103</p>
                        <p className="mt-1 text-lg font-semibold text-black/85">Why is my queue empty before the last loop?</p>
                        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-black/65">It's 11 PM with five tabs open and a recursion error on line 14. Lumi keeps the hint scoped to your screen and pairs you with a classmate when you ask.</p>
                      </div>
                    </div>
                    <div className="absolute inset-x-0 top-0 flex justify-center">
                      <div className="relative overflow-hidden rounded-b-[22px] bg-notch text-white" style={{ width: 360, height: 74 }}>
                        <div className="flex h-full items-center gap-3 px-4 pt-1">
                          <Mascot size={40} mood="look" />
                          <div className="min-w-0 flex-1 text-left">
                            <p className="truncate text-[13px] font-medium">Stuck on INF1 103?</p>
                            <p className="truncate text-xs text-white/55">1 hint ready · Andi is free Thu</p>
                          </div>
                          <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-notch">Review</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Scaled>
              </div>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>
              Always on. <br />
              <span className="relative inline-block">
                Never in the way.
                <Squiggle className="absolute -bottom-1 -left-[3%] h-3 w-[106%]" />
              </span>
            </h2>
            <p className={`mx-auto mt-4 max-w-lg ${LEAD}`}>Studying shouldn't pull you across five tabs. Lumi lives in your laptop's notch so planning, focus, hints, and peers stay right where you work.</p>
          </Reveal>
          <Steps />
        </section>

        {/* Scenarios */}
        <section id="scenarios" className="scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>Inside the Lumi notch.</h2>
            <p className={`mx-auto mt-4 max-w-lg ${LEAD}`}>Everything from your planner calendar to peer chat and Spotify lives in one compact space.</p>
          </Reveal>
          <div className="mx-auto mt-14 max-w-6xl">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <ScenarioCard wide title="Three daily priorities, pulled from your deadlines" text="Add a task or connect your timetable—Lumi organizes deadlines and blocks study time automatically." notch={["INF1 103 · Due Fri", "25 min block open at 7 PM", "Start"]}>
                <div className="paper-noise flex h-full flex-col justify-between rounded-t-xl bg-[#141518] p-3 text-left text-white shadow-[0_18px_40px_-16px_rgba(20,40,80,0.45)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Mascot size={18} />
                      <div>
                        <p className="text-[11px] font-medium leading-none">Welcome, Rina</p>
                        <p className="mt-0.5 text-[9px] text-white/45">a clean slate · nothing planned yet</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-white/40">×</span>
                  </div>
                  <div className="mt-2 grid flex-1 grid-cols-[1.15fr_1.2fr_1fr] gap-2">
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-[#9dbbae]/[0.05] p-2.5 ring-1 ring-[#9dbbae]/30">
                      <div>
                        <span className="text-[7.5px] font-medium tracking-wider text-[#9dbbae] uppercase">Start here</span>
                        <p className="mt-1 text-[12px] font-medium leading-tight text-white">Add your first task</p>
                        <p className="mt-1 text-[8.5px] leading-snug text-white/50">One line is enough. Lumi plans around it.</p>
                      </div>
                      <span className="paper-noise mt-2 flex items-center justify-center rounded-full bg-[#9dbbae] py-1 text-[9px] font-medium text-[#141518]">New task</span>
                    </div>
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.07]">
                      <div className="flex items-center justify-between text-[7.5px] text-white/45">
                        <span className="font-medium tracking-wider uppercase">Today</span>
                        <span>0 of 0</span>
                      </div>
                      <div className="my-auto space-y-2.5">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="flex items-center gap-2">
                            <span className="size-3 shrink-0 rounded-full ring-1 ring-white/20" />
                            <div className="flex-1 space-y-1">
                              <div className="h-1.5 w-full rounded-full bg-white/10" />
                              <div className="h-1.5 w-2/3 rounded-full bg-white/[0.06]" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="paper-noise flex flex-1 flex-col justify-center rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.07]">
                        <span className="text-[7.5px] font-medium tracking-wider text-white/45 uppercase">Calendar</span>
                        <p className="mt-0.5 text-[10px] font-medium text-white">No class yet</p>
                        <p className="mt-0.5 text-[8.5px] text-[#9dbbae]">Connect calendar ›</p>
                      </div>
                      <div className="paper-noise flex flex-1 flex-col justify-center rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.07]">
                        <span className="text-[7.5px] font-medium tracking-wider text-white/45 uppercase">Buddy</span>
                        <p className="mt-0.5 text-[9.5px] font-medium leading-tight text-white">Opens with your first task</p>
                        <p className="mt-0.5 text-[8px] text-white/40">only if you ask</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[8.5px] text-white/50 ring-1 ring-white/[0.06]">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#c9bfe8]" />
                    <span className="truncate">Lumi learns your rhythm after 3 days. Until then it only waits.</span>
                  </div>
                </div>
              </ScenarioCard>
              <ScenarioCard title="Book a classmate, only when you ask" text="Lumi matches compatible peers by course and schedules a study slot or peer chat in seconds." notch={["Thu 19:00 with Andi", "INF1 103 · Same course", "Book"]} delay={100}>
                <div className="paper-noise flex h-full flex-col justify-between rounded-t-xl bg-[#141518] p-3 text-left text-white shadow-[0_18px_40px_-16px_rgba(20,40,80,0.45)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Mascot size={18} />
                      <div>
                        <p className="text-[11px] font-medium leading-none">Buddy</p>
                        <p className="mt-0.5 text-[9px] text-white/45">only because you asked</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-white/40">×</span>
                  </div>
                  <div className="mt-2 grid grid-cols-[1.45fr_1fr] gap-2">
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-[#9bb6d8]/[0.05] p-2.5 ring-1 ring-[#9bb6d8]/30">
                      <span className="text-[7.5px] font-medium tracking-wider text-[#9bb6d8] uppercase">One match · Same course, same hobby</span>
                      <div className="my-1.5 flex items-center gap-2">
                        <span className="paper-noise flex size-7 shrink-0 items-center justify-center rounded-full bg-[#9bb6d8] text-[9px] font-semibold text-[#141518]">AN</span>
                        <div className="min-w-0">
                          <p className="truncate text-[10.5px] font-medium text-white">Andi · CS, 2nd year</p>
                          <p className="truncate text-[8.5px] text-white/45">badminton · graphs</p>
                        </div>
                      </div>
                      <p className="text-[8.5px] leading-snug text-white/75">Free Thursday 19:00. Not tonight, and that is fine.</p>
                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <span className="paper-noise flex items-center justify-center rounded-full bg-[#9bb6d8] px-2 py-1 text-center text-[8.5px] font-medium whitespace-nowrap text-[#141518]">Book Thursday</span>
                        <span className="flex items-center justify-center rounded-full bg-white/10 px-2 py-1 text-center text-[8.5px] font-medium whitespace-nowrap text-white/80">Leave a question</span>
                      </div>
                    </div>
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.07]">
                      <span className="text-[7.5px] font-medium tracking-wider text-white/45 uppercase">The session</span>
                      <ul className="my-auto space-y-1.5 text-[9px] text-white/80">
                        {["45 minutes", "cameras off", "3 people in", "first names only"].map((item) => (
                          <li key={item} className="flex items-center gap-1.5">
                            <span className="size-1.5 shrink-0 rounded-full bg-[#9dbbae]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[8.5px] text-white/50 ring-1 ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#c9bfe8]" />
                      <span className="truncate">No feed, no browsing. One person, from one task.</span>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[8px] text-white/75">No one free?</span>
                  </div>
                </div>
              </ScenarioCard>
              <ScenarioCard title="One screen hint, never the full answer" text="Stuck at 11 PM? Lumi reads the problem on your screen and gives one gentle nudge." notch={["Check your base case", "One hint ready", "Hint"]}>
                <div className="paper-noise flex h-full flex-col justify-between rounded-t-xl bg-[#141518] p-3 text-left text-white shadow-[0_18px_40px_-16px_rgba(20,40,80,0.45)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                    <div className="flex items-center gap-2">
                      <Mascot size={18} />
                      <div>
                        <p className="text-[11px] font-medium leading-none">Lumi</p>
                        <p className="mt-0.5 text-[9px] text-white/45">Replying...</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-white/75">+ New chat</span>
                      <span className="flex size-4 items-center justify-center rounded-full bg-white/10 text-[9px] text-white/55">×</span>
                    </div>
                  </div>
                  <div className="my-2 flex flex-1 flex-col gap-2">
                    <span className="paper-noise self-end rounded-2xl rounded-br-sm bg-[#c9bfe8] px-2.5 py-1 text-[10px] font-medium text-[#141518]">
                      why is my queue empty?
                    </span>
                    <div className="flex items-center gap-1.5 text-[9px] text-[#9dbbae]">
                      <span className="size-1.5 rounded-full bg-[#9dbbae]" />
                      <span>Read lab3.py · line 40</span>
                    </div>
                    <p className="text-[10px] leading-relaxed text-white/90">
                      You mark the node visited before enqueuing it, so by the time it reaches the front its neighbours are already
                      <span className="ml-0.5 inline-block h-2.5 w-[1.5px] translate-y-0.5 bg-white/80" />
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 rounded-full bg-white/[0.04] py-1 pr-1 pl-2.5 text-[9.5px] text-white/40 ring-1 ring-white/10">
                      <span className="truncate">+ &nbsp;Queue a follow-up...</span>
                      <span className="paper-noise flex size-5 shrink-0 items-center justify-center rounded-full bg-[#c9bfe8] text-[8px] text-[#141518]">■</span>
                    </div>
                    <p className="text-center text-[8px] text-white/35">Reads your screen only when you ask · hints, not full solutions</p>
                  </div>
                </div>
              </ScenarioCard>
              <ScenarioCard title="Focus mode in the notch" text="One task, one tab. Run a quiet Pomodoro block without chat, badges, or streaks." notch={["Focus · BFS lab 3", "Lumi is quiet", "Open"]} notchCenter="18:42" notchDarkBtn delay={100}>
                <div className="paper-noise flex h-full flex-col justify-between rounded-t-xl bg-[#141518] p-3 text-left text-white shadow-[0_18px_40px_-16px_rgba(20,40,80,0.45)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Mascot size={18} mood="sleepy" />
                      <div>
                        <p className="text-[11px] font-medium leading-none">Focus</p>
                        <p className="mt-0.5 text-[9px] text-white/45">CS204 · BFS lab 3 · Lumi is quiet</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-white/40">×</span>
                  </div>
                  <div className="mt-2 grid grid-cols-[1.35fr_1fr] gap-2">
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/10">
                      <span className="text-[8px] font-medium tracking-wider text-white/45 uppercase">Session</span>
                      <p className="my-1 font-mono text-[26px] leading-none font-medium tracking-tight tabular-nums">18:42</p>
                      <div className="mt-1 grid grid-cols-2 gap-1.5">
                        <span className="paper-noise rounded-full bg-[#c9bfe8] py-1 text-center text-[9px] font-medium text-[#141518]">Finish</span>
                        <span className="rounded-full bg-white/10 py-1 text-center text-[9px] font-medium text-white/80">Pause</span>
                      </div>
                    </div>
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-white/[0.03] p-2.5 ring-1 ring-white/[0.07]">
                      <div>
                        <span className="text-[8px] font-medium tracking-wider text-white/45 uppercase">One step</span>
                        <p className="mt-1 text-[10px] leading-snug text-white/85">Fix the visited order around line 40.</p>
                      </div>
                      <span className="mt-2 rounded-full bg-white/10 py-1 text-center text-[9px] font-medium text-white/75">Give up gently</span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[9px] text-white/50 ring-1 ring-white/[0.06]">
                    <span className="size-1.5 rounded-full bg-[#c9bfe8]" />
                    <span>One task, one tab. No chat, no badge, no streak.</span>
                  </div>
                </div>
              </ScenarioCard>
              <ScenarioCard title="Live Spotify in the notch" text="See your current study track and lyrics right inside the notch without switching tabs." notch={["Lagi-Lagi Tahun Baru", "Nadin Amizah · Spotify", "Lyrics"]} notchDarkBtn delay={150}>
                <div className="paper-noise flex h-full flex-col justify-between rounded-t-xl bg-[#141518] p-3 text-left text-white shadow-[0_18px_40px_-16px_rgba(20,40,80,0.45)] ring-1 ring-white/10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Mascot size={18} />
                      <div>
                        <p className="text-[11px] font-medium leading-none">Lyrics</p>
                        <p className="mt-0.5 text-[9px] text-white/45">Lagi-Lagi Tahun Baru · Nadin Amizah</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-white/40">×</span>
                  </div>
                  <div className="mt-2 grid grid-cols-[1fr_1.45fr] gap-2">
                    <div className="paper-noise flex flex-col justify-between rounded-xl bg-[#f5be4f]/[0.05] p-2.5 ring-1 ring-[#f5be4f]/30">
                      <div className="flex items-center gap-2">
                        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#f5be4f]/15 ring-1 ring-[#f5be4f]/25">
                          <span className="size-2.5 rounded-full ring-2 ring-[#f5be4f]" />
                        </div>
                        <div>
                          <p className="text-[8px] font-medium tracking-wider text-[#f5be4f] uppercase">Paused</p>
                          <p className="font-mono text-[13px] leading-tight font-medium tabular-nums">2:08</p>
                        </div>
                      </div>
                      <div className="my-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-3/5 rounded-full bg-[#f5be4f]" />
                      </div>
                      <div className="flex items-center justify-center gap-2.5">
                        <span className="text-[9px] text-white/55">⏮</span>
                        <span className="flex size-6 items-center justify-center rounded-full bg-[#f5be4f] text-[9px] text-[#141518]">▶</span>
                        <span className="text-[9px] text-white/55">⏭</span>
                      </div>
                    </div>
                    <div className="paper-noise flex flex-col justify-center space-y-1 rounded-xl bg-white/[0.03] p-2.5 text-[9.5px] leading-snug ring-1 ring-white/[0.07]">
                      <p className="truncate text-white/35">the window hums, the evening grows</p>
                      <p className="truncate border-l-2 border-[#f5be4f] pl-1.5 font-medium text-white">one more page, the night is slow</p>
                      <p className="truncate text-white/55">keep the little lamp aglow</p>
                      <p className="truncate text-white/30">a quiet start, and off we go</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-[9px] text-white/50 ring-1 ring-white/[0.06]">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="size-1.5 shrink-0 rounded-full bg-[#c9bfe8]" />
                      <span className="truncate">Placeholder lyrics for the prototype.</span>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#9dbbae] px-2.5 py-0.5 text-[8.5px] font-medium text-[#141518]">Start session</span>
                  </div>
                </div>
              </ScenarioCard>
            </div>
          </div>
        </section>

        {/* Restraint */}
        <section className="px-4 py-24 sm:px-6 sm:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
            <Reveal className="text-left">
              <h2 className={H2}>
                Sees a lot. <br />
                Says{" "}
                <span className="relative inline-block">
                  very little.
                  <Squiggle className="absolute -bottom-1 -left-[3%] h-3 w-[106%]" />
                </span>
              </h2>
              <p className={`mt-5 max-w-md ${LEAD}`}>A study tool that buzzes all day just breaks your flow. Lumi stays quiet during deep focus and only checks in when you wrap a block or ask for help.</p>
            </Reveal>
            <Reveal delay={100}>
              <DayCard />
            </Reveal>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className={H2}>A study companion that respects boundaries.</h2>
              <p className={`mx-auto mt-4 max-w-lg ${LEAD}`}>Here's what Lumi uses to plan and match peers, and what stays strictly private.</p>
            </Reveal>
            <PrivacyDiagram />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.6fr]">
            <Reveal className="text-left">
              <h2 className={H2}>Questions</h2>
              <Mascot size={80} mood="sleepy" className="mt-8 hidden md:block" />
            </Reveal>
            <Reveal delay={100}>
              <Faq items={FAQ} />
            </Reveal>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="scroll-mt-16 px-4 py-24 sm:px-6 sm:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className={H2}>The people behind Lumi</h2>
            <p className={`mx-auto mt-4 max-w-lg ${LEAD}`}>Built for students who want to grow together. Here's what Lumi would nudge each of us with.</p>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-xl grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2">
            {TEAM.map(([name, line, image], i) => (
              <TeamCard key={name} name={name} line={line} image={image} delay={i * 80} />
            ))}
          </div>
        </section>

        {/* Closing call to action */}
        <section className="relative overflow-hidden px-4 py-28 text-center sm:px-6 sm:py-40">
          <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: CTA_SKY }} />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-background to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-background" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--background)_0%,transparent_70%)] opacity-80" />
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center">
            <Mascot size={64} />
            <h2 className="mt-6 font-display text-5xl leading-[1] sm:text-7xl">Better connections.</h2>
            <p className={`mt-5 max-w-md ${LEAD}`}>Join the waitlist for campus usability testing and early access to Lumi.</p>
            <Waitlist id="waitlist-email-bottom" className="mt-8" />
          </Reveal>
        </section>
      </main>
      <footer className="px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2 text-foreground">
            <Logo size={20} text="text-xl" />
          </div>
          <div className="flex items-center gap-5">
            <a className="transition-colors duration-150 hover:text-foreground" href="/privacy/">Privacy</a>
            <p>© 2026 Lumi</p>
          </div>
        </div>
      </footer>
    </>
  );
}
