"use client"

import { useEffect, useMemo, useState } from "react"
import api from "../../services/api"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-white/10 text-white/80 ring-white/10",
    emerald: "bg-emerald-500/10 text-emerald-200 ring-emerald-500/20",
    sky: "bg-sky-500/10 text-sky-200 ring-sky-500/20",
    amber: "bg-amber-500/10 text-amber-200 ring-amber-500/20",
    rose: "bg-rose-500/10 text-rose-200 ring-rose-500/20",
  }

  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
        tones[tone] ?? tones.neutral,
      ].join(" ")}
    >
      {children}
    </span>
  )
}

function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
      <div className="text-xs text-white/55">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-white">{value}</div>
      {hint ? <div className="mt-1 text-xs text-white/45">{hint}</div> : null}
    </div>
  )
}

export default function Admin() {
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")

  const [createTournament, setCreateTournament] = useState({
    name: "",
    season: "",
    location: "",
  })

  const [createMatch, setCreateMatch] = useState({
    tournamentId: "",
    homeTeamId: "",
    awayTeamId: "",
    date: "",
  })

  const kpis = useMemo(() => {
    const tournamentCount = tournaments.length
    return [
      { label: "Tournaments", value: tournamentCount, hint: "Created seasons" },
      { label: "Matches", value: "—", hint: "Coming next" },
      { label: "Teams", value: "—", hint: "API not added yet" },
      { label: "Events", value: "—", hint: "Live tracking later" },
    ]
  }, [tournaments.length])

  async function loadTournaments() {
    setError("")
    setNotice("")
    setLoading(true)
    try {
      const res = await api.get("/tournaments")
      setTournaments(res.data ?? [])
    } catch (e) {
      setError("Could not load tournaments. Is the backend running on port 5000?")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTournaments()
  }, [])

  async function onCreateTournament(e) {
    e.preventDefault()
    setError("")
    setNotice("")

    try {
      await api.post("/tournaments", createTournament)
      setCreateTournament({ name: "", season: "", location: "" })
      setNotice("Tournament created successfully.")
      await loadTournaments()
    } catch (e) {
      setError("Failed to create tournament.")
    }
  }

  async function onCreateMatch(e) {
    e.preventDefault()
    setError("")
    setNotice("")

    try {
      await api.post("/matches", {
        ...createMatch,
        date: createMatch.date ? new Date(createMatch.date).toISOString() : undefined,
      })
      setCreateMatch({ tournamentId: "", homeTeamId: "", awayTeamId: "", date: "" })
      setNotice("Match scheduled successfully.")
    } catch (e) {
      setError("Failed to schedule match. Check the IDs and date.")
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-neutral-950">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900" />
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.sky.500/.22),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-220px] right-[-160px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.emerald.500/.18),transparent_60%)] blur-2xl" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Admin Console
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              FootStats Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/60">
              Create tournaments and schedule matches. This dashboard is designed to
              feel premium and “product-like”, ready for teams, players, and live
              match events next.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-white/15 bg-white/5 text-white hover:bg-white/10"
              onClick={loadTournaments}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh"}
            </Button>
            <Badge tone="sky">v1 dashboard</Badge>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
          {kpis.map((k) => (
            <StatCard key={k.label} label={k.label} value={k.value} hint={k.hint} />
          ))}
        </div>

        {(notice || error) && (
          <div className="mt-6 grid gap-3">
            {notice ? (
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
                {notice}
              </div>
            ) : null}
            {error ? (
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Create Tournament</CardTitle>
                <Badge tone="emerald">POST /tournaments</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={onCreateTournament} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80">Tournament name</Label>
                  <Input
                    className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                    placeholder="Local League"
                    value={createTournament.name}
                    onChange={(e) =>
                      setCreateTournament((s) => ({ ...s, name: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-white/80">Season</Label>
                    <Input
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="2026"
                      value={createTournament.season}
                      onChange={(e) =>
                        setCreateTournament((s) => ({ ...s, season: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">Location</Label>
                    <Input
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="Main Ground"
                      value={createTournament.location}
                      onChange={(e) =>
                        setCreateTournament((s) => ({
                          ...s,
                          location: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                </div>

                <Button className="h-10 w-full bg-white text-neutral-900 hover:bg-white/90">
                  Create tournament
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Schedule Match</CardTitle>
                <Badge tone="amber">POST /matches</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={onCreateMatch} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white/80">Tournament</Label>
                  <select
                    className="h-10 w-full rounded-lg border border-white/10 bg-neutral-950/40 px-3 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                    value={createMatch.tournamentId}
                    onChange={(e) =>
                      setCreateMatch((s) => ({ ...s, tournamentId: e.target.value }))
                    }
                    required
                  >
                    <option value="" className="bg-neutral-950">
                      Select tournament
                    </option>
                    {tournaments.map((t) => (
                      <option key={t.id} value={t.id} className="bg-neutral-950">
                        {t.name} • {t.season}
                      </option>
                    ))}
                  </select>
                  <div className="text-xs text-white/45">
                    Teams API isn’t wired yet, so enter team IDs manually for now.
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-white/80">Home team ID</Label>
                    <Input
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="uuid..."
                      value={createMatch.homeTeamId}
                      onChange={(e) =>
                        setCreateMatch((s) => ({ ...s, homeTeamId: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white/80">Away team ID</Label>
                    <Input
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="uuid..."
                      value={createMatch.awayTeamId}
                      onChange={(e) =>
                        setCreateMatch((s) => ({ ...s, awayTeamId: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-white/80">Match date & time</Label>
                  <Input
                    type="datetime-local"
                    className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                    value={createMatch.date}
                    onChange={(e) =>
                      setCreateMatch((s) => ({ ...s, date: e.target.value }))
                    }
                    required
                  />
                </div>

                <Button className="h-10 w-full bg-white text-neutral-900 hover:bg-white/90">
                  Schedule match
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6">
          <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
            <CardHeader>
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <CardTitle className="text-lg">Tournaments</CardTitle>
                <Badge tone={loading ? "sky" : "neutral"}>
                  {loading ? "Loading..." : `${tournaments.length} total`}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="grid gap-3 md:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-20 rounded-2xl border border-white/10 bg-neutral-950/40"
                    />
                  ))}
                </div>
              ) : tournaments.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-neutral-950/40 px-4 py-6 text-sm text-white/60">
                  No tournaments yet. Create your first one above.
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {tournaments.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-2xl border border-white/10 bg-neutral-950/40 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {t.name}
                          </div>
                          <div className="mt-1 text-xs text-white/55">
                            Season {t.season} • {t.location}
                          </div>
                        </div>
                        <Badge tone="emerald">Active</Badge>
                      </div>
                      <div className="mt-3 break-all rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">
                        {t.id}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}