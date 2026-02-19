"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type FadeInSectionProps = {
  children: ReactNode;
  className?: string;
};

function FadeInSection({ children, className = "" }: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transform transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

type TypewriterTextProps = {
  text: string;
  speed?: number;
  pause?: number;
};

function TypewriterText({ text, speed = 80, pause = 1200 }: TypewriterTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= text.length) return;

    const timeout = setTimeout(() => {
      setDisplayed((prev) => prev + text.charAt(index));
      setIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timeout);
  }, [index, text, speed]);

  useEffect(() => {
    if (index !== text.length) return;

    const timeout = setTimeout(() => {
      setDisplayed("");
      setIndex(0);
    }, pause);

    return () => clearTimeout(timeout);
  }, [index, pause, text.length]);

  return (
    <>
      {displayed}
      <span className="ml-1 border-r-2 border-accent align-middle animate-pulse" />
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Playful geometric background */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center">
        <div className="h-72 w-[40rem] -rotate-6 bg-gradient-to-tr from-accent/40 via-primary/15 to-primary-dark/40 opacity-70 blur-3xl" />
      </div>
      <div className="pointer-events-none absolute -left-24 top-40 -z-10 hidden h-64 w-64 rotate-12 bg-primary/5 shadow-[0_0_0_1px_rgba(148,163,184,0.4)] sm:block" />
      <div className="pointer-events-none absolute -right-16 top-80 -z-10 hidden h-40 w-40 -rotate-12 rounded-[2.5rem] bg-accent/15 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] sm:block" />
      {/* Header */}
      <header className="border-b border-border/60 bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-xs text-primary">
                  IK
                </span>
                <span className="text-base">InvoiceKirim</span>
              </Link>
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm text-muted hover:text-primary transition-colors">
                  Masuk
                </Link>
                <Link
                  href="/signup"
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-primary-dark hover:bg-accent-light transition-colors"
                >
                  Daftar Gratis
                </Link>
              </div>
            </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main>
        <FadeInSection>
          <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <div className="text-center lg:text-left">
                <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Solusi Invoice #1 untuk Freelancer Indonesia
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  Invoice Profesional
                  <br />
                  <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                    <TypewriterText text="dalam 30 Detik" />
                  </span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed lg:mx-0">
                  Buat, kirim, dan lacak invoice dengan mudah. Tanpa ribet, tanpa biaya tersembunyi.
                  Fokus kerja Anda, kami urus invoicenya.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                  <Link
                    href="/signup"
                    className="w-full rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-primary-dark shadow-[0_18px_40px_rgba(212,168,83,0.45)] hover:-translate-y-0.5 hover:bg-accent-light transition-all sm:w-auto"
                  >
                    Mulai Gratis Sekarang
                  </Link>
                  <Link
                    href="#"
                    className="w-full rounded-xl border-2 border-primary bg-card/80 px-8 py-3.5 text-base font-semibold text-primary shadow-sm hover:bg-primary hover:text-card transition-all sm:w-auto"
                  >
                    Lihat Demo
                  </Link>
                </div>
                <p className="mt-4 text-sm text-muted">
                  Gratis selamanya untuk 10 invoice/bulan. Tanpa kartu kredit.
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute -inset-8 rounded-[2.25rem] bg-gradient-to-br from-accent/30 via-primary/15 to-primary-dark/30 opacity-90 blur-3xl" />
                <div className="absolute -right-10 -top-6 h-16 w-16 rotate-12 rounded-2xl border border-primary/20 bg-primary/5" />
                <div className="absolute -left-6 bottom-0 h-10 w-10 -rotate-12 rounded-full border border-accent/50 bg-accent/20" />

                <div className="relative rounded-[1.9rem] bg-card p-6 shadow-2xl border border-border/70">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-muted">InvoiceKirim</p>
                      <p className="mt-1 text-sm font-semibold text-foreground">Invoice #INV-2025-021</p>
                    </div>
                    <div className="rounded-full bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                      Menunggu Pembayaran
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-muted">
                    <div>
                      <p className="font-semibold text-foreground text-xs">Dikirim ke</p>
                      <p className="mt-1">PT Sukses Selalu</p>
                      <p>finance@klien.com</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-xs">Tanggal</p>
                      <p className="mt-1">12 Feb 2025</p>
                      <p>Jatuh tempo: 19 Feb 2025</p>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-border/80 bg-background/60">
                    <div className="grid grid-cols-12 border-b border-border/80 px-4 py-2 text-[11px] font-medium text-muted">
                      <div className="col-span-6">Deskripsi</div>
                      <div className="col-span-2 text-right">Qty</div>
                      <div className="col-span-2 text-right">Rate</div>
                      <div className="col-span-2 text-right">Total</div>
                    </div>
                    <div className="divide-y divide-border/60 text-[11px]">
                      <div className="grid grid-cols-12 px-4 py-2">
                        <div className="col-span-6">
                          <p className="font-medium text-foreground">Desain Landing Page</p>
                          <p className="text-muted">InvoiceKirim — Freelancer</p>
                        </div>
                        <div className="col-span-2 text-right text-muted">1</div>
                        <div className="col-span-2 text-right text-muted">Rp7.500.000</div>
                        <div className="col-span-2 text-right font-medium text-foreground">Rp7.500.000</div>
                      </div>
                      <div className="grid grid-cols-12 px-4 py-2">
                        <div className="col-span-6">
                          <p className="font-medium text-foreground">Retainer Bulanan</p>
                          <p className="text-muted">Maintenance & update</p>
                        </div>
                        <div className="col-span-2 text-right text-muted">1</div>
                        <div className="col-span-2 text-right text-muted">Rp2.500.000</div>
                        <div className="col-span-2 text-right font-medium text-foreground">Rp2.500.000</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div className="space-y-1 text-[11px] text-muted">
                      <p className="font-medium text-foreground">Metode Pembayaran</p>
                      <p>BCA • 1234567890</p>
                      <p>a.n. Nama Freelancer</p>
                    </div>
                    <div className="w-40 rounded-2xl bg-primary text-white px-4 py-3 shadow-lg shadow-primary/40">
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Jumlah yang harus dibayar</span>
                        <span className="text-white/70">IDR</span>
                      </div>
                      <p className="mt-1 text-lg font-semibold tracking-tight">Rp10.000.000</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-muted">
                    <p>Invoice otomatis dibuat dengan InvoiceKirim</p>
                    <span className="rounded-full bg-primary/5 px-3 py-1 text-[10px] font-medium text-primary">
                      Lihat versi PDF
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* Features Section */}
        <FadeInSection>
          <section className="bg-card/90 py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Fitur Utama
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                    Semua yang Anda butuhkan
                    <span className="block text-lg font-medium text-muted">
                      untuk kirim invoice rapi & profesional
                    </span>
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Dibuat khusus untuk freelancer & UMKM digital
                </div>
              </div>

              <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/* Feature 1 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rotate-12 bg-primary/5" />
                  <div className="pointer-events-none absolute -left-10 bottom-0 h-16 w-16 -rotate-12 rounded-full bg-accent/10" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">
                    Buat Invoice Cepat
                  </h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Template profesional siap pakai. Isi detail klien & project, invoice rapi langsung jadi.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
                  <div className="pointer-events-none absolute -right-6 top-8 h-16 w-16 rotate-45 border border-accent/40 bg-accent/15" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-accent/20 p-3">
                    <svg className="h-6 w-6 text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">Kirim Langsung</h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Kirim invoice via email atau link yang bisa diakses dari mana saja, kapan saja.
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <div className="pointer-events-none absolute -left-4 top-4 h-10 w-10 -rotate-12 rounded-lg bg-primary/10" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">Track Pembayaran</h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Status invoice selalu update. Lihat mana yang sudah dibayar, pending, atau overdue.
                  </p>
                </div>

                {/* Feature 4 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
                  <div className="pointer-events-none absolute -right-10 bottom-0 h-16 w-16 rotate-45 bg-accent/1
0" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-accent/20 p-3">
                    <svg className="h-6 w-6 text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">Multi Mata Uang</h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Support IDR, USD, SGD, dan lain-lain. Tetap rapi walau klien campuran lokal & internasional.
                  </p>
                </div>

                {/* Feature 5 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <div className="pointer-events-none absolute -left-6 -top-6 h-14 w-14 rotate-12 rounded-2xl bg-primary/10" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-primary/10 p-3">
                    <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">Reminder Otomatis</h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Kirim pengingat otomatis yang sopan ke klien saat invoice mendekati atau lewat jatuh tempo.
                  </p>
                </div>

                {/* Feature 6 */}
                <div className="group relative overflow-hidden rounded-2xl border border-border bg-background/80 p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl">
                  <div className="pointer-events-none absolute right-2 top-2 h-8 w-8 rotate-45 border border-accent/40" />
                  <div className="relative mb-4 inline-flex rounded-xl bg-accent/20 p-3">
                    <svg className="h-6 w-6 text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="relative text-lg font-semibold text-foreground">Laporan & Analitik</h3>
                  <p className="relative mt-2 text-sm text-muted leading-relaxed">
                    Pantau performa invoice dan pendapatan bulanan lewat visual yang mudah dibaca.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* Pricing Section */}
        <FadeInSection>
          <section className="bg-background py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Pilih Paket Sesuai Kebutuhan
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted text-lg">
                Mulai gratis, upgrade kapan saja saat bisnis dan jumlah client Anda berkembang.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
              {/* Starter Plan */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Starter</h3>
                  <p className="mt-2 text-sm text-muted">
                    Cocok untuk freelancer yang baru mulai mengelola invoice secara profesional.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">Rp0</span>
                    <span className="text-sm text-muted">/bulan</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Gratis selamanya, tanpa kartu kredit.</p>
                  <ul className="mt-6 space-y-2 text-sm text-muted">
                    <li>• Hingga 10 invoice / bulan</li>
                    <li>• Template invoice profesional</li>
                    <li>• Kirim via email & link</li>
                    <li>• Notifikasi status dasar</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-all">
                  Mulai dengan Starter
                </button>
              </div>

              {/* Pro Plan - Highlighted */}
              <div className="relative flex flex-col justify-between rounded-2xl border-2 border-accent bg-gradient-to-b from-card to-accent/10 p-8 shadow-xl lg:-mt-4">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-xs font-semibold text-primary-dark shadow-sm">
                    Paling Populer
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Pro</h3>
                  <p className="mt-2 text-sm text-muted">
                    Untuk freelancer aktif yang butuh alur invoice rapi dan terlihat super profesional.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">Rp149k</span>
                    <span className="text-sm text-muted">/bulan</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Semua fitur Starter + fitur lanjutan.</p>
                  <ul className="mt-6 space-y-2 text-sm text-muted">
                    <li>• Hingga 100 invoice / bulan</li>
                    <li>• Branding custom dengan logo & warna</li>
                    <li>• Pengingat otomatis sebelum & sesudah jatuh tempo</li>
                    <li>• Laporan pendapatan bulanan & tahunan</li>
                    <li>• Support prioritas via WhatsApp</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-primary-dark shadow-sm hover:bg-accent-light transition-all">
                  Pilih Paket Pro
                </button>
              </div>

              {/* Bisnis Plan */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Bisnis</h3>
                  <p className="mt-2 text-sm text-muted">
                    Untuk studio, agensi, atau tim kecil yang mengelola banyak project sekaligus.
                  </p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">Rp349k</span>
                    <span className="text-sm text-muted">/bulan</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Untuk 5 user. Tambahan user bisa ditambahkan.</p>
                  <ul className="mt-6 space-y-2 text-sm text-muted">
                    <li>• Invoice tak terbatas</li>
                    <li>• Multi user & peran (owner, finance, admin)</li>
                    <li>• Laporan terperinci per client & project</li>
                    <li>• Ekspor data ke CSV/Excel</li>
                    <li>• Onboarding dan dukungan prioritas</li>
                  </ul>
                </div>
                <button className="mt-8 w-full rounded-lg border border-primary bg-transparent px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-card transition-all">
                  Hubungi untuk Bisnis
                </button>
              </div>
            </div>
          </div>
          </section>
        </FadeInSection>

        {/* Social Proof / Stats */}
        <FadeInSection>
          <section className="py-16 bg-primary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent lg:text-4xl">5,000+</div>
                <div className="mt-1 text-sm text-white/80">Freelancer Aktif</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent lg:text-4xl">50,000+</div>
                <div className="mt-1 text-sm text-white/80">Invoice Terkirim</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent lg:text-4xl">Rp 2M+</div>
                <div className="mt-1 text-sm text-white/80">Total Transaksi</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent lg:text-4xl">4.9/5</div>
                <div className="mt-1 text-sm text-white/80">Rating User</div>
              </div>
            </div>
          </div>
          </section>
        </FadeInSection>

        {/* CTA Section */}
        <FadeInSection>
          <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-primary-dark px-8 py-16 text-center shadow-xl lg:px-16">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Siap Tampil Lebih Profesional?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80 text-lg">
                Bergabung dengan ribuan freelancer Indonesia yang sudah menggunakan InvoiceKirim
              </p>
              <Link
                href="/signup"
                className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-primary-dark shadow-sm hover:bg-accent-light transition-colors"
              >
                Daftar Gratis Sekarang
              </Link>
              <p className="mt-4 text-sm text-white/60">
                Setup kurang dari 1 menit. Tanpa kartu kredit.
              </p>
            </div>
          </div>
          </section>
        </FadeInSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between sm:flex-row">
            <div className="text-lg font-bold text-primary">InvoiceKirim</div>
            <p className="mt-4 text-sm text-muted sm:mt-0">
              2025 InvoiceKirim. Dibuat untuk freelancer Indonesia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
