"use client"

import { useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import Link from "next/link"
import api from "../../services/api"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function RegisterForm() {
  const router = useRouter()
  const { register, handleSubmit, formState } = useForm()
  const [serverError, setServerError] = useState("")

  const isSubmitting = formState.isSubmitting

  const hints = useMemo(
    () => [
      "Create tournaments in seconds",
      "Schedule matches cleanly",
      "Build a premium admin flow",
    ],
    []
  )

  const onSubmit = async (data) => {
    setServerError("")
    try {
      await api.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      })
      router.push("/login")
    } catch (err) {
      setServerError("Registration failed. Try a different email.")
    }
  }

  return (
    <main className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-neutral-950">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900" />
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.emerald.500/.30),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-200px] right-[-160px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.indigo.500/.25),transparent_60%)] blur-2xl" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <section className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-2 md:py-16">
        <div className="hidden md:flex md:flex-col md:justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            FootStats • Create your admin account
          </div>

          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white">
            Launch your season like a pro.
          </h1>

          <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-white/65">
            A clean tournament workflow with a modern dashboard feel. Register now and
            keep everything organized — teams, matches, and events.
          </p>

          <div className="mt-6 grid gap-3">
            {hints.map((t) => (
              <div
                key={t}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 backdrop-blur"
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-sky-500/10 to-indigo-500/20 blur-2xl" />

            <Card className="border-white/10 bg-white/5 text-white shadow-2xl shadow-black/40 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  Create your FootStats account
                </CardTitle>
                <div className="mt-2 text-center text-xs text-white/60">
                  Already have an account?{" "}
                  <Link href="/login" className="font-semibold text-white underline underline-offset-4">
                    Sign in
                  </Link>
                </div>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-white/80">Name</Label>
                    <Input
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="Your full name"
                      {...register("name", { required: true })}
                    />
                    {formState.errors.name && (
                      <div className="text-xs text-rose-200/90">Name is required.</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/80">Email</Label>
                    <Input
                      type="email"
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="you@company.com"
                      {...register("email", { required: true })}
                    />
                    {formState.errors.email && (
                      <div className="text-xs text-rose-200/90">Email is required.</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/80">Password</Label>
                    <Input
                      type="password"
                      className="border-white/10 bg-neutral-950/40 text-white placeholder:text-white/35"
                      placeholder="Create a strong password"
                      {...register("password", { required: true, minLength: 6 })}
                    />
                    {formState.errors.password && (
                      <div className="text-xs text-rose-200/90">
                        Password must be at least 6 characters.
                      </div>
                    )}
                  </div>

                  {serverError ? (
                    <div className="rounded-lg border border-rose-200/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">
                      {serverError}
                    </div>
                  ) : null}

                  <Button
                    className="h-10 w-full bg-white text-neutral-900 hover:bg-white/90"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Creating account..." : "Create account"}
                  </Button>

                  <div className="text-center text-xs text-white/50">
                    By continuing you agree to basic usage terms for this demo app.
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}

