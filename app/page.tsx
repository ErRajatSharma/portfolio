import { about, experience, profile, projects, skills } from "@/data/portfolio";

const nav = ["about", "experience", "projects", "contact"];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-zinc-100 bg-white/80 backdrop-blur dark:border-zinc-900 dark:bg-zinc-950/80">
        <nav className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <a href="#" className="font-semibold">{profile.name}</a>
          <ul className="flex gap-4 text-sm text-zinc-500 sm:gap-6">
            {nav.map((n) => (
              <li key={n}>
                <a href={`#${n}`} className="capitalize hover:text-zinc-900 dark:hover:text-white">{n}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4">
        <section className="py-20 sm:py-28">
          <p className="mb-3 text-sm text-zinc-500">{profile.role} · {profile.location}</p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
            Hi, I&apos;m {profile.name}.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
              Get in touch
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-900">
                Resume
              </a>
            )}
          </div>
        </section>

        <Section id="about" title="About">
          <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{about}</p>
          <div className="mt-8 space-y-4">
            {skills.map((s) => (
              <div key={s.group} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="w-32 shrink-0 text-sm font-medium">{s.group}</span>
                <div className="flex flex-wrap gap-2">{s.items.map((i) => <Tag key={i}>{i}</Tag>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((e) => (
              <li key={e.company + e.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{e.role} · {e.company}</h3>
                  <span className="text-sm text-zinc-500">{e.period}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-zinc-600 dark:text-zinc-400">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => {
              const card = (
                <div className="h-full rounded-xl border border-zinc-200 p-5 transition hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600">
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{p.title}{p.href && " ↗"}</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                </div>
              );
              return p.href ? (
                <a key={p.title} href={p.href} target="_blank" rel="noreferrer">{card}</a>
              ) : (
                <div key={p.title}>{card}</div>
              );
            })}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-zinc-600 dark:text-zinc-400">
            Open to interesting work and conversations. Best way to reach me:
          </p>
          <a href={`mailto:${profile.email}`} className="mt-3 inline-block text-xl font-semibold text-zinc-900 underline decoration-emerald-500 underline-offset-4 dark:text-white">
            {profile.email}
          </a>
          <div className="mt-6 flex gap-5 text-sm">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white">
                {l.label}
              </a>
            ))}
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-3xl px-4 py-10 text-sm text-zinc-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
