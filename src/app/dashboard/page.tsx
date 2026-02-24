import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { signOut } from '@/actions/auth'
import Link from 'next/link'

type Invoice = {
  id: string
  invoice_number: string
  client_name: string
  total: number
  status: 'pending' | 'paid'
  created_at: string
  due_date: string
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateString))
}

function StatusBadge({ status }: { status: 'pending' | 'paid' }) {
  if (status === 'paid') {
    return (
      <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
        Lunas
      </span>
    )
  }
  return (
    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
      Belum Dibayar
    </span>
  )
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Fetch invoices
  const { data: invoices } = await supabase
    .from('invoices')
    .select('id, invoice_number, client_name, total, status, created_at, due_date')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Calculate stats
  const totalInvoices = invoices?.length || 0
  const pendingInvoices = invoices?.filter((i) => i.status === 'pending').length || 0
  const paidInvoices = invoices?.filter((i) => i.status === 'paid').length || 0
  const totalRevenue = invoices?.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.total, 0) || 0

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-xs text-primary">
              IK
            </span>
            InvoiceKirim
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted">{user.email}</span>
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-background"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Greeting */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Halo, {user.email}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {totalInvoices === 0
                ? 'Mulai buat invoice pertama kamu!'
                : `Kamu punya ${totalInvoices} invoice`}
            </p>
          </div>
          <Link
            href="/dashboard/invoices/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-card shadow-[0_14px_30px_rgba(15,23,42,0.45)] transition-all hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Bikin Invoice Baru
          </Link>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Total Invoice</p>
            <p className="mt-2 text-3xl font-bold text-foreground">{totalInvoices}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Belum Dibayar</p>
            <p className="mt-2 text-3xl font-bold text-accent">{pendingInvoices}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Lunas</p>
            <p className="mt-2 text-3xl font-bold text-green-600">{paidInvoices}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Total Pendapatan</p>
            <p className="mt-2 text-3xl font-bold text-foreground">{formatCurrency(totalRevenue)}</p>
          </div>
        </div>

        {/* Invoice list */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-foreground">Daftar Invoice</h2>

          {invoices && invoices.length > 0 ? (
            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-background/50">
                    <tr>
                      <th className="px-4 py-3 font-medium text-muted">No. Invoice</th>
                      <th className="px-4 py-3 font-medium text-muted">Klien</th>
                      <th className="px-4 py-3 font-medium text-muted">Total</th>
                      <th className="px-4 py-3 font-medium text-muted">Status</th>
                      <th className="px-4 py-3 font-medium text-muted">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {invoices.map((invoice) => (
                      <tr
                        key={invoice.id}
                        className="cursor-pointer transition-colors hover:bg-primary/5"
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          <Link
                            href={`/dashboard/invoices/${invoice.id}`}
                            className="block hover:text-primary"
                          >
                            {invoice.invoice_number}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-muted">
                          <Link
                            href={`/dashboard/invoices/${invoice.id}`}
                            className="block"
                          >
                            {invoice.client_name}
                          </Link>
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground">
                          <Link
                            href={`/dashboard/invoices/${invoice.id}`}
                            className="block"
                          >
                            {formatCurrency(invoice.total)}
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={`/dashboard/invoices/${invoice.id}`}
                            className="block"
                          >
                            <StatusBadge status={invoice.status} />
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-muted">
                          <Link
                            href={`/dashboard/invoices/${invoice.id}`}
                            className="block"
                          >
                            {formatDate(invoice.created_at)}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-16">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="mt-4 text-sm font-medium text-foreground">
                Belum ada invoice.
              </p>
              <p className="mt-1 text-sm text-muted">
                Yuk bikin yang pertama!
              </p>
              <Link
                href="/dashboard/invoices/new"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-card transition-colors hover:bg-primary-dark"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Bikin Invoice
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
