"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useRouter } from "next/navigation"
import Link from "next/link"
import api from "../../services/api"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginForm() {

 const { register, handleSubmit, formState } = useForm()
 const router = useRouter()
 const [serverError, setServerError] = useState("")

 const onSubmit = async (data) => {

  try {
   setServerError("")

   const res = await api.post("/auth/login", data)

   localStorage.setItem("token", res.data.token)

   router.push("/admin")

  } catch (err) {
   setServerError("Invalid email or password. Please try again.")

  }

 }

 return (

  <main className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-neutral-950">
   <div className="absolute inset-0">
    <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950 to-neutral-900" />
    <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.indigo.500/.30),transparent_60%)] blur-2xl" />
    <div className="absolute bottom-[-200px] left-[-140px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,theme(colors.sky.500/.22),transparent_60%)] blur-2xl" />
    <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(theme(colors.white)_1px,transparent_1px)] [background-size:24px_24px]" />
   </div>

   <section className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 md:grid-cols-2 md:py-16">
    <div className="hidden md:block">
     <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
      Welcome back • FootStats Admin
     </div>

     <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white">
      Your dashboard is waiting.
     </h1>

     <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-white/65">
      Sign in to manage tournaments, schedule matches, and keep your season tidy.
      This UI is built with Tailwind v4 + shadcn to feel like a premium product.
     </p>

     <div className="mt-7 grid gap-3">
      {[
       { t: "Smart layout", d: "Clean spacing, crisp typography, modern cards." },
       { t: "Fast workflow", d: "Login → Admin flow ready for expansion." },
       { t: "Theme-ready", d: "CSS variables + dark mode foundations." },
      ].map((x) => (
       <div
        key={x.t}
        className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
       >
        <div className="text-sm font-semibold text-white">{x.t}</div>
        <div className="mt-1 text-xs leading-relaxed text-white/60">{x.d}</div>
       </div>
      ))}
     </div>
    </div>

    <div className="flex items-center justify-center">
     <div className="relative w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-sky-500/10 to-emerald-500/20 blur-2xl" />

      <Card className="border-white/10 bg-white/5 text-white shadow-2xl shadow-black/40 backdrop-blur">
       <CardHeader>
        <CardTitle className="text-2xl text-center">
         Sign in to FootStats
        </CardTitle>
        <div className="mt-2 text-center text-xs text-white/60">
         New here?{" "}
         <Link
          href="/register"
          className="font-semibold text-white underline underline-offset-4"
         >
          Create an account
         </Link>
        </div>
       </CardHeader>

       <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
           placeholder="Your password"
           {...register("password", { required: true })}
          />
          {formState.errors.password && (
           <div className="text-xs text-rose-200/90">Password is required.</div>
          )}
         </div>

         {serverError ? (
          <div className="rounded-lg border border-rose-200/20 bg-rose-500/10 px-3 py-2 text-sm text-rose-100">
           {serverError}
          </div>
         ) : null}

         <Button
          className="h-10 w-full bg-white text-neutral-900 hover:bg-white/90"
          disabled={formState.isSubmitting}
         >
          {formState.isSubmitting ? "Signing in..." : "Sign in"}
         </Button>

         <div className="flex items-center justify-between text-xs text-white/55">
          <span>Tip: use your admin credentials</span>
          <Link href="/" className="text-white/70 underline underline-offset-4">
           Back to home
          </Link>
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