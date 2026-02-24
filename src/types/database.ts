export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      invoices: {
        Row: {
          id: string
          user_id: string
          invoice_number: string
          client_name: string
          client_email: string
          items: Json
          total: number
          notes: string
          status: 'pending' | 'paid'
          created_at: string
          due_date: string | null
        }
        Insert: {
          id?: string
          user_id: string
          invoice_number: string
          client_name: string
          client_email: string
          items?: Json
          total: number
          notes?: string
          status?: 'pending' | 'paid'
          created_at?: string
          due_date?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          invoice_number?: string
          client_name?: string
          client_email?: string
          items?: Json
          total?: number
          notes?: string
          status?: 'pending' | 'paid'
          created_at?: string
          due_date?: string | null
        }
      }
    }
  }
}
