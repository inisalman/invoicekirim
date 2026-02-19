import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Geometric background */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center">
        <div className="h-72 w-[40rem] -rotate-6 bg-gradient-to-tr from-accent/40 via-primary/15 to-primary-dark/40 opacity-70 blur-3xl" />
      </div>
      <div className="pointer-events-none absolute -left-20 top-56 -z-10 h-52 w-52 rotate-12 bg-primary/5 shadow-[0_0_0_1px_rgba(148,163,184,0.4)]" />
      <div className="pointer-events-none absolute -right-16 bottom-10 -z-10 h-40 w-40 -rotate-12 rounded-[2.5rem] bg-accent/15 shadow-[0_0_0_1px_rgba(15,23,42,0.08)]" />

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-xs text-primary">
              IK
            </span>
            InvoiceKirim
          </Link>
          <p className="text-xs text-muted">
            Belum punya akun?{" "}
            <Link href="/signup" className="font-semibold text-primary hover:text-primary-light">
              Daftar dulu
            </Link>
          </p>
        </header>

        {/* Content */}
        <main className="flex flex-1 items-center justify-center py-8">
          <div className="grid w-full max-w-4xl items-stretch gap-10 rounded-3xl bg-card/90 p-6 shadow-xl ring-1 ring-border/60 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            {/* Left: copy */}
            <div className="relative hidden flex-col justify-between border-r border-border/60 pr-8 lg:flex">
              <div>
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                  Masuk Dashboard
                </span>
                <h1 className="mt-4 text-3xl font-bold text-foreground">
                  Kembali ke{" "}
                  <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                    invoice Anda
                  </span>
                </h1>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  Lacak pembayaran, kirim reminder, dan kirim invoice baru hanya dalam beberapa klik.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 text-xs text-muted">
                <div className="rounded-2xl border border-border/70 bg-background/80 p-4">
                  <p className="text-[11px] font-semibold text-foreground">Freelancer UI Designer</p>
                  <p className="mt-1 text-[11px]">+ Rp18.500.000 bulan ini</p>
                  <p className="mt-3 text-[11px] text-muted">3 invoice belum dibayar</p>
                </div>
                <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-background/80 p-4">
                  <div className="pointer-events-none absolute -right-4 -top-4 h-10 w-10 rotate-45 bg-accent/20" />
                  <p className="text-[11px] font-semibold text-foreground">Notifikasi lembut ke klien</p>
                  <p className="mt-2 text-[11px] text-muted">
                    “Halo, mengingatkan invoice INV-021 yang jatuh tempo kemarin ya 🙏”
                  </p>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="relative">
              <div className="pointer-events-none absolute -right-6 -top-6 h-10 w-10 rotate-12 rounded-xl bg-primary/10" />
              <div className="pointer-events-none absolute -left-4 bottom-6 h-9 w-9 -rotate-12 rounded-full bg-accent/20" />

              <div className="relative">
                <div className="inline-flex items-center gap-1 rounded-full bg-background/80 p-1 text-xs text-muted">
                  <button className="rounded-full bg-card px-3 py-1 font-medium text-foreground shadow-sm">
                    Masuk
                  </button>
                  <Link
                    href="/signup"
                    className="rounded-full px-3 py-1 font-medium text-muted hover:text-foreground transition-colors"
                  >
                    Daftar
                  </Link>
                </div>

                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Masuk ke akun InvoiceKirim
                </h2>
                <p className="mt-2 text-xs text-muted">
                  Gunakan email yang sama dengan yang Anda pakai saat mendaftar.
                </p>

                <form className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-foreground">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="freelancer@contoh.com"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="password" className="block text-xs font-medium text-foreground">
                        Password
                      </label>
                      <button
                        type="button"
                        className="text-[11px] font-medium text-primary hover:text-primary-light"
                      >
                        Lupa password?
                      </button>
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="••••••••"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      id="remember"
                      name="remember"
                      type="checkbox"
                      className="h-3.5 w-3.5 rounded border-border text-primary focus:ring-primary/30"
                    />
                    <label htmlFor="remember" className="text-[11px] text-muted">
                      Tetap masuk di perangkat ini
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-card shadow-[0_14px_30px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
                  >
                    Masuk
                  </button>

                  <div className="relative mt-4 text-[11px] text-muted">
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-border/60" />
                    <span className="relative mx-auto block w-fit bg-card px-2 text-[10px] uppercase tracking-[0.2em] text-muted">
                      atau
                    </span>
                  </div>

                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-background"
                  >
                    <span className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/10 to-accent/40" />
                    Masuk dengan akun lain
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>

        <footer className="flex items-center justify-between py-6 text-[11px] text-muted">
          <p>© {new Date().getFullYear()} InvoiceKirim. Semua hak cipta.</p>
          <div className="flex gap-4">
            <button className="hover:text-foreground">Kebijakan Privasi</button>
            <button className="hover:text-foreground">Syarat & Ketentuan</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

