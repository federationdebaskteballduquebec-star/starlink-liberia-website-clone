'use server'

import { redirect } from 'next/navigation'
import { findPlan } from '@/lib/site'

export type OrderState = { error?: string }

const MIN_PHONE_DIGITS = 7
const MAX_PHONE_DIGITS = 15
const TELEGRAM_TIMEOUT_MS = 5000

async function notifyTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('Telegram notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set')
    return
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    })
    if (!response.ok) {
      console.error('Telegram notification failed with status', response.status)
    }
  } catch (error) {
    console.error('Telegram notification failed', error instanceof Error ? error.name : 'unknown error')
  }
}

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
  await notifyTelegram(
    [
      `New order ${reference}`,
      `Plan: ${plan.name} (${plan.durationDays} days)`,
      `Price: ${plan.priceLrd === 0 ? 'Free trial' : `LRD ${plan.priceLrd}`}`,
      `Phone: ${digits}`,
    ].join('\n'),
  )

  redirect(`/status?ref=${reference}&plan=${encodeURIComponent(plan.id)}`)
}
