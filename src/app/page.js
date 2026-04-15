import Link from "next/link"

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900" />
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.indigo.500/.35),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-180px] left-[-120px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.emerald.500/.25),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-220px] right-[-160px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.sky.500/.25),transparent_60%)] blur-2xl" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-6xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live match-ready dashboard for football stats
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
            FootStats — where every match becomes a story.
          </h1>

          <p className="max-w-xl text-pretty text-base leading-relaxed text-white/70 md:text-lg">
            Create tournaments, schedule matches, and build a clean admin workflow.
            Designed like a premium product from day one — fast, elegant, and easy to
            extend.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-neutral-900 shadow-lg shadow-white/10 transition hover:-translate-y-0.5 hover:bg-white/90"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Create account
            </Link>
            <div className="text-xs text-white/50">
              Tip: try admin after login
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4">
            {[
              { k: "Fast setup", v: "Next + shadcn" },
              { k: "Secure-ready", v: "JWT workflow" },
              { k: "Modern UI", v: "Tailwind v4" },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur"
              >
                <div className="text-xs font-medium text-white/80">{item.k}</div>
                <div className="text-xs text-white/55">{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Preview card */}
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-sky-500/10 to-emerald-500/20 blur-2xl" />
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-white">FootStats Console</div>
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                <span className="h-2 w-2 rounded-full bg-green-400/80" />
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-neutral-950/40 p-4">
                <div className="text-xs text-white/50">Today</div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-white">Tournament</div>
                    <div className="text-xs text-white/60">Season 2026 • Local League</div>
                  </div>
                  <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    Ready
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { t: "Matches", v: "12" },
                  { t: "Teams", v: "8" },
                  { t: "Players", v: "160+" },
                  { t: "Events", v: "Live" },
                ].map((c) => (
                  <div
                    key={c.t}
                    className="rounded-2xl border border-white/10 bg-neutral-950/40 p-4"
                  >
                    <div className="text-xs text-white/50">{c.t}</div>
                    <div className="mt-1 text-xl font-semibold text-white">{c.v}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-neutral-950/40 p-4">
                <div className="text-xs text-white/50">Next match</div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="text-sm font-semibold text-white">Blue FC</div>
                  <div className="text-xs text-white/50">vs</div>
                  <div className="text-sm font-semibold text-white">United XI</div>
                </div>
                <div className="mt-2 text-xs text-white/60">
                  Upcoming • 7:30 PM • Main Ground
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}