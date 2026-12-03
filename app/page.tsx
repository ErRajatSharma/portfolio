import Reveal from "./Reveal";
import RoleTyper from "./RoleTyper";
import {
  about, ai, education, experience, kitchen, principles, profile, projects,
  recommendations, skills, stats, wins, writing,
} from "@/data/portfolio";

const nav = ["ai", "work", "experience", "projects", "writing", "contact"];

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
      <span className="text-zinc-600">{n} /</span> {children}
    </p>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
      {children}
    </span>
  );
}

function Terminal() {
  const lines: [string, string][] = [
    ["text-zinc-500", "$ curl /api/outlets/serviceable?lat=..&lng=.."],
    ["text-zinc-400", "→ scanning delivery zones…"],
    ["text-red-400", "  before   1750 ms"],
  ];
  return (
    <div className="relative rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl shadow-amber-500/5 backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        <span className="ml-3 font-mono text-[11px] text-zinc-500">friday-night.log</span>
      </div>
      <div className="space-y-2 p-5 font-mono text-[13px] leading-relaxed">
        {lines.map(([c, t], i) => (
          <p key={i} className={`term-line ${c}`} style={{ animationDelay: `${0.3 + i * 0.6}s` }}>{t}</p>
        ))}
        <div className="term-line h-2 overflow-hidden rounded bg-white/5" style={{ animationDelay: "2s" }}>
          <div className="bar-shrink h-full rounded bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400" />
        </div>
        <p className="term-line text-emerald-400" style={{ animationDelay: "4.2s" }}>  after    ≈ 0 ms  ✓ zones redesigned</p>
        <p className="term-line pt-2 text-zinc-500" style={{ animationDelay: "4.8s" }}>$ search --semantic &quot;something spicy &amp; cheesy&quot;</p>
        <p className="term-line text-sky-300" style={{ animationDelay: "5.4s" }}>  ✦ embed → vector match → &quot;Peri Peri Cheese Pizza&quot;</p>
        <p className="term-line text-zinc-500" style={{ animationDelay: "6s" }}>
          $ <span className="cursor inline-block h-4 w-2 translate-y-0.5 bg-amber-400" />
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const marqueeItems = [...new Set(skills.filter((s) => s.tone !== "muted").flatMap((s) => s.items))];

  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] glow" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-grid" />

      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#07090c]/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="font-mono text-sm font-semibold text-white">
            rajat<span className="text-amber-400">.</span>dev
          </a>
          <ul className="hidden gap-7 text-sm text-zinc-400 md:flex">
            {nav.map((n) => (
              <li key={n}>
                <a href={`#${n}`} className={`transition hover:text-white ${n === "ai" ? "uppercase text-sky-300" : "capitalize"}`}>{n}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-zinc-900 transition hover:bg-amber-300">
            Let&apos;s talk
          </a>
        </nav>
      </header>

      <main className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="grid items-center gap-12 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.status}
            </div>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 min-h-[2.5rem] text-2xl font-semibold sm:text-4xl">
              <RoleTyper roles={profile.roles} />
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Backend Lead @ uEngage", "AI / LLM Engineer", "8+ years"].map((b, i) => (
                <span key={b} className={`rounded-full border px-3 py-1 text-xs font-medium ${i === 1 ? "border-sky-400/40 bg-sky-400/10 text-sky-300" : "border-white/15 text-zinc-300"}`}>
                  {b}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">{profile.intro}</p>
            <p className="mt-3 font-mono text-sm text-zinc-500">
              I build backends that hold up on <span className="text-amber-400">Friday night.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ai" className="rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300">
                See my work →
              </a>
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                  Download résumé
                </a>
              )}
              {profile.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <Terminal />
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-[#0b0e12] p-6 sm:p-8">
              <p className="text-2xl font-bold text-white sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm text-zinc-500">{s.label}</p>
            </Reveal>
          ))}
        </section>

        {/* AI */}
        <section id="ai" className="scroll-mt-24 py-24">
          <Reveal className="relative overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-transparent p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              <span className="text-zinc-600">01 /</span> AI Engineering
            </p>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">{ai.title}</h2>
            <p className="mt-5 max-w-2xl text-lg text-zinc-400">{ai.intro}</p>

            <div className="mt-10 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
              {ai.pipeline.map((step, i) => (
                <span key={step} className="flex items-center gap-2">
                  <span className={`rounded-lg border px-3 py-2 ${step === "LLM" ? "border-sky-400/60 bg-sky-400/15 text-sky-200" : "border-white/10 bg-[#07090c]/70 text-zinc-300"}`}>
                    {step}
                  </span>
                  {i < ai.pipeline.length - 1 && <span className="text-sky-400/60">→</span>}
                </span>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ai.capabilities.map((c, i) => (
                <Reveal key={c.title} delay={i * 70}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#07090c]/60 p-5 transition hover:-translate-y-1 hover:border-sky-400/40">
                    <span className="text-2xl">{c.icon}</span>
                    <h3 className="mt-3 font-semibold text-white">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        {/* About */}
        <section className="grid gap-10 py-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow n="02">About</Eyebrow>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Where a slow query becomes a cold pizza.
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-zinc-400">
            {about.map((p) => <p key={p}>{p}</p>)}
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              {principles.map((p) => (
                <div key={p.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="text-sm font-semibold text-white">{p.title}</p>
                  <p className="mt-1 text-sm text-zinc-500">{p.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Wins */}
        <section id="work" className="scroll-mt-24 py-24">
          <Reveal>
            <Eyebrow n="03">Selected work</Eyebrow>
            <h2 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl">Things I&apos;m proud of shipping</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-6">
            {wins.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className={i < 2 ? "md:col-span-3" : "md:col-span-2"}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition hover:-translate-y-1 hover:border-amber-400/40">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-400/0 blur-2xl transition group-hover:bg-amber-400/20" />
                  <p className="font-mono text-xs text-zinc-600">0{i + 1}</p>
                  <h3 className={`mt-3 font-bold text-white ${i === 0 ? "text-3xl text-gradient" : "text-xl"}`}>{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{w.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{w.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Kitchen */}
        <section className="py-12">
          <Reveal className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent p-8 sm:p-12">
            <Eyebrow n="04">How I think</Eyebrow>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The best system design lesson is a restaurant kitchen on a Friday night.
            </h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {kitchen.map((k) => (
                <div key={k.concept} className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#07090c]/60 p-4">
                  <span className="text-2xl">{k.emoji}</span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-400">{k.concept}</p>
                    <p className="mt-1 text-sm text-zinc-300">{k.scene}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-mono text-sm text-zinc-400">
              A system that only works on a quiet day is not a good system. <span className="text-white">Build for Friday night.</span>
            </p>
          </Reveal>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 py-24">
          <Reveal>
            <Eyebrow n="05">Experience</Eyebrow>
            <h2 className="mb-12 text-3xl font-bold tracking-tight text-white sm:text-4xl">8+ years, junior dev to team lead</h2>
          </Reveal>
          <ol className="relative border-l border-white/10 pl-8">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 60} className="relative pb-12 last:pb-0">
                <span className={`absolute -left-[37px] top-1.5 h-3 w-3 rounded-full ring-4 ring-[#07090c] ${i === 0 ? "bg-amber-400" : "bg-zinc-600"}`} />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-white">
                    {e.role} <span className="text-zinc-500">@ {e.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-zinc-500">{e.period} · {e.place}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-zinc-400">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3"><span className="text-amber-400/70">▹</span>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <Reveal className="relative pt-12">
              <span className="absolute -left-[37px] top-[54px] h-3 w-3 rounded-full bg-zinc-700 ring-4 ring-[#07090c]" />
              <p className="text-white">{education.degree}</p>
              <p className="font-mono text-xs text-zinc-500">{education.school} · {education.period}</p>
            </Reveal>
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 py-12">
          <Reveal>
            <Eyebrow n="06">Projects</Eyebrow>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">20+ products, many industries</h2>
            <p className="mb-10 text-zinc-500">Healthcare, commerce, education, HR, hospitality — a few I built end to end.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:-translate-y-1 hover:border-emerald-400/40">
                  <p className="font-mono text-xs font-semibold text-emerald-400">{p.metric}</p>
                  <h3 className="mt-2 font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.body}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      {/* Marquee */}
      <div className="my-20 overflow-hidden border-y border-white/5 py-5">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-2xl font-semibold text-zinc-700">
          {[...marqueeItems, ...marqueeItems].map((s, i) => (
            <span key={i}>{s} <span className="text-amber-500/50">✦</span></span>
          ))}
        </div>
      </div>

      <main className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Stack */}
        <section id="stack" className="scroll-mt-24 py-12">
          <Reveal>
            <Eyebrow n="07">Stack</Eyebrow>
            <h2 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl">Tools I reach for</h2>
          </Reveal>
          <div className="divide-y divide-white/5 rounded-2xl border border-white/10">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 50} className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center ${s.tone === "muted" ? "opacity-50" : ""}`}>
                <span className={`w-36 shrink-0 font-mono text-sm ${s.tone === "ai" ? "text-sky-300" : s.tone === "core" ? "text-amber-400" : s.tone === "ops" ? "text-emerald-400" : "text-zinc-500"}`}>
                  {s.group}
                </span>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1 text-sm transition ${
                        s.tone === "core"
                          ? "border-amber-400/40 bg-amber-400/10 font-medium text-amber-200"
                          : s.tone === "ai"
                          ? "border-sky-400/40 bg-sky-400/10 text-sky-200"
                          : s.tone === "ops"
                          ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
                          : s.tone === "muted"
                          ? "border-white/5 text-xs text-zinc-500"
                          : "border-white/10 text-zinc-300 hover:border-amber-400/50 hover:text-white"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="scroll-mt-24 py-24">
          <Reveal>
            <Eyebrow n="08">Writing</Eyebrow>
            <h2 className="mb-10 text-3xl font-bold tracking-tight text-white sm:text-4xl">Notes from the backend</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {writing.map((w, i) => (
              <Reveal key={w.hook} delay={i * 80}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20">
                  <span className="font-mono text-xs text-emerald-400">{w.tag}</span>
                  <p className="mt-4 text-lg font-semibold leading-snug text-white">&ldquo;{w.hook}&rdquo;</p>
                  <p className="mt-3 text-sm text-zinc-400">{w.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {recommendations.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <figure className="h-full rounded-2xl border border-white/10 p-8">
                  <span className="font-serif text-5xl leading-none text-amber-400/60">&ldquo;</span>
                  <blockquote className="-mt-2 text-zinc-300">{r.quote}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-white">{r.name}</span>
                    <span className="text-zinc-500"> · {r.title}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 pb-24">
          <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-[#07090c] p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 glow opacity-70" />
            <div className="relative">
              <Eyebrow n="09">Contact</Eyebrow>
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Building something that has to work on <span className="text-gradient">Friday night?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-zinc-400">
                Backend, system design or bringing LLMs into a real product — always happy to talk with engineers, founders and tech leaders.
              </p>
              <a href={`mailto:${profile.email}`} className="mt-8 inline-block break-all rounded-full bg-amber-400 px-8 py-3.5 font-semibold text-zinc-950 transition hover:scale-105 hover:bg-amber-300">
                {profile.email}
              </a>
              <div className="mt-6 flex justify-center gap-6 text-sm text-zinc-500">
                {profile.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="hover:text-white">{l.label} ↗</a>
                ))}
                {profile.resumeUrl && (
                  <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="hover:text-white">Résumé ↓</a>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-zinc-600">
        © {new Date().getFullYear()} {profile.name} · {profile.location} · English · Hindi · Punjabi
      </footer>
    </div>
  );
}
