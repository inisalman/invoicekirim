'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export type InvoiceItem = {
  name: string
  quantity: number
  price: number
}

export type CreateInvoiceData = {
  invoice_number: string
  client_name: string
  client_email: string
  items: InvoiceItem[]
  total: number
  notes: string
  due_date: string
}

export async function getNextInvoiceNumber(): Promise<string> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return 'INV-001'
  }

  const { data, error } = await supabase
    .from('invoices')
    .select('invoice_number')
    .eq('user_id', user.id)
    .order('invoice_number', { ascending: false })
    .limit(1)

  if (error || !data || data.length === 0) {
    return 'INV-001'
  }

  const lastNumber = data[0].invoice_number
  const match = lastNumber.match(/INV-(\d+)/)
  if (match) {
    const nextNum = parseInt(match[1], 10) + 1
    return `INV-${nextNum.toString().padStart(3, '0')}`
  }

  return 'INV-001'
}

export async function createInvoice(data: CreateInvoiceData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Unauthorized' }
  }

  // Validate
  if (!data.client_name.trim()) {
    return { error: 'Nama client wajib diisi' }
  }

  if (!data.items || data.items.length === 0) {
    return { error: 'Minimal 1 item diperlukan' }
  }

  const { error } = await supabase.from('invoices').insert({
    user_id: user.id,
    invoice_number: data.invoice_number,
    client_name: data.client_name,
    client_email: data.client_email,
    items: data.items,
    total: data.total,
    notes: data.notes,
    status: 'pending',
    due_date: data.due_date || null,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/dashboard')
}

export async function toggleInvoiceStatus(invoiceId: string, newStatus: 'pending' | 'paid') {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Unauthorized' }
  }

  const { error } = await supabase
    .from('invoices')
    .update({ status: newStatus })
    .eq('id', invoiceId)
    .eq('user_id', user.id)

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}

export async function getInvoice(invoiceId: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { invoice: null, error: 'Unauthorized' }
  }

  const { data: invoice, error } = await supabase
    .from('invoices')
    .select('*')
    .eq('id', invoiceId)
    .eq('user_id', user.id)
    .single()

  if (error) {
    return { invoice: null, error: error.message }
  }

  return { invoice, error: null }
}
