import Link from "next/link"
import { Button } from "../ui/button"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/70 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
            ⚽
          </span>
          <span className="text-sm font-semibold tracking-tight">FootStats</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/admin"
            className="rounded-lg px-3 py-2 text-sm text-white/80 transition hover:bg-white/5 hover:text-white"
          >
            Admin
          </Link>

          <Link href="/login">
            <Button variant="ghost" className="text-white/85 hover:text-white">
              Login
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-white text-neutral-900 hover:bg-white/90">
              Register
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}