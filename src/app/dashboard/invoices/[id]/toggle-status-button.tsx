'use client'

import { useState, useTransition } from 'react'
import { toggleInvoiceStatus } from '@/actions/invoice'

export function ToggleStatusButton({
  invoiceId,
  currentStatus,
}: {
  invoiceId: string
  currentStatus: 'pending' | 'paid'
}) {
  const [status, setStatus] = useState(currentStatus)
  const [isPending, startTransition] = useTransition()

  const handleToggle = () => {
    const newStatus = status === 'pending' ? 'paid' : 'pending'
    startTransition(async () => {
      const result = await toggleInvoiceStatus(invoiceId, newStatus)
      if (result.success) {
        setStatus(newStatus)
      }
    })
  }

  if (status === 'pending') {
    return (
      <button
        onClick={handleToggle}
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:opacity-50"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        {isPending ? 'Menyimpan...' : 'Tandai Lunas'}
      </button>
    )
  }

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-background disabled:opacity-50"
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {isPending ? 'Menyimpan...' : 'Tandai Belum Bayar'}
    </button>
  )
}
