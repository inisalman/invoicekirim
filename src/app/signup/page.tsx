import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Geometric background */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center">
        <div className="h-72 w-[40rem] rotate-3 bg-gradient-to-tr from-accent/35 via-primary/10 to-primary-dark/40 opacity-80 blur-3xl" />
      </div>
      <div className="pointer-events-none absolute -left-24 top-64 -z-10 h-56 w-56 -rotate-6 rounded-[2.5rem] bg-accent/15 shadow-[0_0_0_1px_rgba(148,163,184,0.5)]" />
      <div className="pointer-events-none absolute -right-10 bottom-16 -z-10 h-40 w-40 rotate-12 bg-primary/8 shadow-[0_0_0_1px_rgba(15,23,42,0.08)]" />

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
            Sudah punya akun?{" "}
            <Link href="/login" className="font-semibold text-primary hover:text-primary-light">
              Masuk di sini
            </Link>
          </p>
        </header>

        {/* Content */}
        <main className="flex flex-1 items-center justify-center py-8">
          <div className="grid w-full max-w-4xl items-stretch gap-10 rounded-3xl bg-card/90 p-6 shadow-xl ring-1 ring-border/60 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            {/* Left: form */}
            <div className="relative">
              <div className="pointer-events-none absolute -right-6 -top-6 h-10 w-10 rotate-12 rounded-xl bg-primary/10" />
              <div className="pointer-events-none absolute -left-4 bottom-6 h-9 w-9 -rotate-12 rounded-full bg-accent/20" />

              <div className="relative">
                <div className="inline-flex items-center gap-1 rounded-full bg-background/80 p-1 text-xs text-muted">
                  <Link
                    href="/login"
                    className="rounded-full px-3 py-1 font-medium text-muted hover:text-foreground transition-colors"
                  >
                    Masuk
                  </Link>
                  <button className="rounded-full bg-card px-3 py-1 font-medium text-foreground shadow-sm">
                    Daftar
                  </button>
                </div>

                <h2 className="mt-5 text-xl font-semibold text-foreground">
                  Daftar gratis dalam hitungan detik
                </h2>
                <p className="mt-2 text-xs text-muted">
                  Tidak perlu kartu kredit. Cukup email dan nama usaha Anda.
                </p>

                <form className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-foreground">
                      Nama lengkap
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Nama Anda"
                    />
                  </div>

                  <div>
                    <label htmlFor="business" className="block text-xs font-medium text-foreground">
                      Nama brand / usaha
                    </label>
                    <input
                      id="business"
                      name="business"
                      type="text"
                      required
                      className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Contoh: Studio Desain UI"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-foreground">
                      Email kerja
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

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="password" className="block text-xs font-medium text-foreground">
                        Password
                      </label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                        placeholder="Minimal 8 karakter"
                      />
                    </div>
                    <div>
                      <label htmlFor="confirmPassword" className="block text-xs font-medium text-foreground">
                        Konfirmasi password
                      </label>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        required
                        className="mt-2 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none ring-0 placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
                        placeholder="Ulangi password"
                      />
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      className="mt-0.5 h-3.5 w-3.5 rounded border-border text-primary focus:ring-primary/30"
                      required
                    />
                    <label htmlFor="terms" className="text-[11px] text-muted">
                      Saya menyetujui{" "}
                      <button type="button" className="font-medium text-primary hover:text-primary-light">
                        Syarat & Ketentuan
                      </button>{" "}
                      dan{" "}
                      <button type="button" className="font-medium text-primary hover:text-primary-light">
                        Kebijakan Privasi
                      </button>
                      .
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-primary-dark shadow-[0_18px_40px_rgba(212,168,83,0.45)] transition-all hover:-translate-y-0.5 hover:bg-accent-light"
                  >
                    Buat akun gratis
                  </button>

                  <p className="mt-3 text-[11px] text-muted">
                    Paket gratis selamanya untuk hingga 10 invoice per bulan. Upgrade kapan saja saat bisnis Anda tumbuh.
                  </p>
                </form>
              </div>
            </div>

            {/* Right: preview / benefits */}
            <div className="relative hidden flex-col justify-between border-l border-border/60 pl-8 lg:flex">
              <div>
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                  Dirancang untuk freelancer
                </span>
                <h1 className="mt-4 text-3xl font-bold text-foreground">
                  Invoice yang rapi,{" "}
                  <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                    klien makin percaya
                  </span>
                </h1>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  Branding usaha Anda tampil konsisten di setiap invoice—logo, warna, dan detail bisnis profesional.
                </p>
              </div>

              <div className="mt-8 space-y-4 text-xs text-muted">
                <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 p-4">
                  <div className="pointer-events-none absolute -right-6 -top-6 h-12 w-12 rotate-45 bg-primary/8" />
                  <p className="text-[11px] font-semibold text-foreground">Contoh header invoice</p>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-medium text-foreground">Studio Desain UI</p>
                      <p className="text-[11px] text-muted">invoice@studioanda.com</p>
                    </div>
                    <div className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-medium text-primary-dark">
                      Logo & warna brand Anda
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-border/70 bg-background/90 p-4">
                    <p className="text-[11px] font-semibold text-foreground">Mulai dari template</p>
                    <p className="mt-2 text-[11px] text-muted">
                      Tinggal isi nama klien, project, dan nominal. Tidak perlu desain dari nol.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-background/90 p-4">
                    <p className="text-[11px] font-semibold text-foreground">Kirim sekali klik</p>
                    <p className="mt-2 text-[11px] text-muted">
                      Kirim link atau email dengan tampilan yang sudah mobile-friendly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="flex items-center justify-between py-6 text-[11px] text-muted">
          <p>© {new Date().getFullYear()} InvoiceKirim. Dibuat untuk freelancer & UMKM Indonesia.</p>
          <div className="flex gap-4">
            <button className="hover:text-foreground">Bantuan</button>
            <button className="hover:text-foreground">Kontak</button>
          </div>
        </footer>
      </div>
    </div>
  );
}

