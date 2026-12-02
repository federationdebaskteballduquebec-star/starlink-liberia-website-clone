'use server'

import { redirect } from 'next/navigation'
import { findPlan } from '@/lib/site'

export type OrderState = { error?: string }

const MIN_PHONE_DIGITS = 7
const MAX_PHONE_DIGITS = 15

export async function createOrder(_previous: OrderState, formData: FormData): Promise<OrderState> {
  const plan = findPlan(String(formData.get('planId') ?? ''))
  if (!plan) {
    return { error: 'This plan is no longer available. Go back and choose a plan again.' }
  }

  const digits = String(formData.get('phone') ?? '').replace(/\D/g, '')
  if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
    return { error: 'Enter the phone number the plan should be activated on.' }
  }

  const reference = crypto.randomUUID().slice(0, 8).toUpperCase()
  redirect(`/status?ref=${reference}&plan=${encodeURIComponent(plan.id)}`)
}
