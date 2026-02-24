import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'

type InvoiceItem = {
  name: string
  quantity: number
  price: number
}

type Invoice = {
  id: string
  invoice_number: string
  client_name: string
  client_email: string
  items: InvoiceItem[]
  total: number
  notes: string
  status: 'pending' | 'paid'
  created_at: string
  due_date: string | null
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
    month: 'long',
    year: 'numeric',
  }).format(new Date(dateString))
}

function StatusBadge({ status }: { status: 'pending' | 'paid' }) {
  if (status === 'paid') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        Lunas
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800">
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      Menunggu Pembayaran
    </span>
  )
}

export default async function PublicInvoicePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const { data: invoice, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !invoice) {
    notFound()
  }

  const items = invoice.items as InvoiceItem[]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-primary/10 text-xs text-primary">
              IK
            </span>
            InvoiceKirim
          </Link>
          <div className="text-xs text-muted">
            Invoice Digital
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Invoice Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{invoice.invoice_number}</h1>
            <p className="mt-1 text-sm text-muted">Dibuat pada {formatDate(invoice.created_at)}</p>
            {invoice.due_date && (
              <p className="mt-0.5 text-sm text-muted">Jatuh tempo: {formatDate(invoice.due_date)}</p>
            )}
          </div>
          <StatusBadge status={invoice.status} />
        </div>

        {/* Invoice Content */}
        <div className="space-y-6">
          {/* Client Info */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Ditagihkan kepada</h2>
            <p className="text-lg font-semibold text-foreground">{invoice.client_name}</p>
            {invoice.client_email && (
              <p className="mt-1 text-sm text-muted">{invoice.client_email}</p>
            )}
          </div>

          {/* Items Table */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background/50">
                <tr>
                  <th className="px-6 py-3 font-medium text-muted">Item</th>
                  <th className="px-6 py-3 font-medium text-muted text-right">Qty</th>
                  <th className="px-6 py-3 font-medium text-muted text-right">Harga</th>
                  <th className="px-6 py-3 font-medium text-muted text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {items.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-foreground">{item.name}</td>
                    <td className="px-6 py-4 text-muted text-right">{item.quantity}</td>
                    <td className="px-6 py-4 text-muted text-right">{formatCurrency(item.price)}</td>
                    <td className="px-6 py-4 text-foreground text-right font-medium">
                      {formatCurrency(item.quantity * item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t-2 border-border bg-background/50">
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-right font-medium text-foreground">
                    Total
                  </td>
                  <td className="px-6 py-4 text-right text-xl font-bold text-primary">
                    {formatCurrency(invoice.total)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Catatan</h2>
              <p className="text-sm text-foreground whitespace-pre-wrap">{invoice.notes}</p>
            </div>
          )}

          {/* Payment Info for Pending */}
          {invoice.status === 'pending' && (
            <div className="rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <h2 className="mb-2 text-sm font-semibold text-foreground">Informasi Pembayaran</h2>
              <p className="text-sm text-muted">
                Silakan hubungi pengirim invoice untuk informasi pembayaran.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted">
            Invoice ini dibuat dengan{' '}
            <Link href="/" className="text-primary hover:underline">
              InvoiceKirim
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
