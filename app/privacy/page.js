import { Mascot } from "@/components/mascot";

export const metadata = {
  title: "Privacy · Lumi",
  description: "What the Lumi waitlist collects, why, and how to have it removed.",
};

const MAIL = "hello@example.com";
const Mail = () => (
  <a className="text-alfred hover:underline" href={`mailto:${MAIL}`}>
    {MAIL}
  </a>
);

const SECTIONS = [
  ["Who we are", <p key="p">Lumi is a floating desktop notch companion built for university students. This policy covers this website and its waitlist. Send questions to <Mail />.</p>],
  [
    "What we collect",
    <ul key="u" className="list-disc space-y-2 pl-5">
      <li><strong className="font-medium text-foreground">Your email address</strong>, and the date you joined, if you sign up for the waitlist.</li>
      <li><strong className="font-medium text-foreground">Your IP address</strong>, briefly, to block spam and duplicate signups. It is never saved alongside your email and is dropped within minutes.</li>
    </ul>,
  ],
  ["How we use it", <p key="p">Only to write to you about Lumi: prototype usability testing, early access, and launch updates. You can unsubscribe from any of those emails or ask to be removed at any time. If you live in the EU or UK, we rely on your consent, which you give by joining.</p>],
  ["Who else sees it", <p key="p">The service providers that host this site, store the waitlist, and send our team internal alerts. They handle your email only to provide those services to us. We never sell your information or share it for advertising.</p>],
  ["Cookies and tracking", <p key="p">None. This site sets no cookies and runs no analytics or ad trackers. Since we don't follow you across sites, browser Do Not Track settings change nothing here.</p>],
  ["How long we keep it", <p key="p">Until you ask us to delete it, or until we no longer need the waitlist, whichever is first.</p>],
  ["Your choices", <p key="p">Email <Mail /> to see the information we hold about you, fix it, or delete it. We'll handle it within 30 days. Depending on where you live, you may also be able to complain to your local data protection authority.</p>],
  ["Children", <p key="p">The waitlist isn't intended for anyone under 13, and we don't knowingly collect their information.</p>],
  ["Changes", <p key="p">If this policy changes, we'll update it here and change the date below.</p>],
];

export default function Privacy() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-16 sm:px-6 sm:py-24">
      <a href="/" className="flex h-7 w-fit items-center gap-2">
        <Mascot size={24} />
        <span className="font-display text-xl leading-none">Lumi</span>
      </a>
      <h1 className="mt-[45px] font-display text-4xl leading-tight sm:text-5xl">Privacy</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">The short version: we only collect your email so we can invite you when Lumi is ready for testing.</p>
      <div className="mt-12 space-y-10 text-[15px] leading-relaxed text-foreground/80">
        {SECTIONS.map(([title, body]) => (
          <section key={title}>
            <h2 className="font-display text-2xl leading-tight text-foreground">{title}</h2>
            <div className="mt-3">{body}</div>
          </section>
        ))}
      </div>
      <p className="mt-16 text-sm text-muted-foreground">Last updated November 23, 2026</p>
    </main>
  );
}
