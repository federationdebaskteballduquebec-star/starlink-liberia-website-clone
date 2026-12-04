'use client'

import { useActionState, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react'
import { createOrder, type OrderState } from '@/app/pay/actions'
import { type Plan, demoCheckout, formatDuration, formatPrice } from '@/lib/site'

const initialState: OrderState = {}

function digitsOnly(value: string, max: number) {
  return value.replace(/\D/g, '').slice(0, max)
}

export function PayForm({ plan }: { plan: Plan }) {
  const [state, formAction, isPending] = useActionState(createOrder, initialState)
  const [step, setStep] = useState<'auth' | 'verify'>('auth')
  const [phone, setPhone] = useState('')
  const [pin, setPin] = useState('')
  const [code, setCode] = useState('')
  const [showPin, setShowPin] = useState(false)
  const [error, setError] = useState('')

  function continueToCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const phoneDigits = digitsOnly(phone, 15)
    if (phoneDigits.length < 7) {
      setError('Enter the phone number the plan should be activated on.')
      return
    }
    if (pin !== demoCheckout.pin) {
      setError(`Enter the sample PIN ${demoCheckout.pin}. It is checked in this browser only.`)
      return
    }
    setError('')
    setStep('verify')
  }

  function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code !== demoCheckout.code) {
      setError(`Enter the sample code ${demoCheckout.code} shown above. No message is sent.`)
      return
    }
    setError('')
    const data = new FormData()
    data.set('planId', plan.id)
    data.set('phone', digitsOnly(phone, 15))
    formAction(data)
  }

  const visibleError = error || state.error

  return (
    <div className="flex min-h-dvh flex-col bg-white text-[#101828]">
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
        <div className="relative min-h-[300px] flex-1 overflow-hidden bg-neutral-900">
          <img
            src="/images/pay-hero.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
          />
          <Link
            href="/"
            aria-label="Back to plans"
            className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </Link>
        </div>

        <svg
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="-mt-14 block h-14 w-full fill-white"
        >
          <path d="M0,70 C240,30 420,30 660,66 C900,102 1080,96 1260,60 C1330,46 1400,52 1440,58 L1440,112 L0,112 Z" />
        </svg>

        <div className="px-6 pt-2 pb-12">
          <p className="text-sm font-semibold text-[#ff7900]">
            {`${plan.name} · ${formatDuration(plan.durationDays)} · ${formatPrice(plan)}`}
          </p>

          <div className="mt-4 rounded-2xl border border-[#ff7900]/35 bg-[#fff6ee] px-4 py-3 text-sm text-[#7a3e00]">
            <p className="font-semibold">Presentation demo</p>
            <p className="mt-1 text-pretty">
              {`No payment is taken. Sample PIN ${demoCheckout.pin}. Sample code ${demoCheckout.code}. Both stay in this browser and are not sent.`}
            </p>
          </div>

          {step === 'auth' ? (
            <form onSubmit={continueToCode} className="mt-6">
              <h1 className="text-[1.75rem] font-extrabold tracking-tight">Authentication</h1>

              <div className="mt-5 flex items-center gap-3.5 border-b border-neutral-200 py-2.5 focus-within:border-[#ff7900]">
                <UserRound aria-hidden="true" className="size-6 shrink-0 text-[#ff7900]" />
                <div className="min-w-0 flex-1">
                  <label htmlFor="activation-phone" className="block text-xs font-semibold">
                    Phone number to activate
                  </label>
                  <input
                    id="activation-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={15}
                    placeholder="07-00-00-00-00"
                    value={phone}
                    onChange={(event) => setPhone(digitsOnly(event.target.value, 15))}
                    className="w-full border-none bg-transparent py-1 text-base text-[#667085] outline-none placeholder:text-[#98a2b3]"
                  />
                </div>
              </div>

              <div className="mt-2 flex items-center gap-3.5 border-b border-neutral-200 py-2.5 focus-within:border-[#ff7900]">
                <LockKeyhole aria-hidden="true" className="size-6 shrink-0 text-[#ff7900]" />
                <div className="min-w-0 flex-1">
                  <label htmlFor="demo-pin" className="block text-xs font-semibold">
                    Sample PIN <span className="text-[#ff7900]">*</span>
                  </label>
                  <input
                    id="demo-pin"
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={4}
                    placeholder="Enter 4-digit sample PIN"
                    value={pin}
                    onChange={(event) => setPin(digitsOnly(event.target.value, 4))}
                    className="w-full border-none bg-transparent py-1 text-base text-[#667085] outline-none placeholder:text-[#98a2b3]"
                  />
                </div>
                <button
                  type="button"
                  aria-label={showPin ? 'Hide sample PIN' : 'Show sample PIN'}
                  aria-pressed={showPin}
                  onClick={() => setShowPin((current) => !current)}
                  className="text-[#98a2b3]"
                >
                  {showPin ? (
                    <EyeOff aria-hidden="true" className="size-5" />
                  ) : (
                    <Eye aria-hidden="true" className="size-5" />
                  )}
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#1d4ed8]">
                {`Type the sample PIN ${demoCheckout.pin}, then continue to the sample code. Nothing is charged.`}
              </p>

              {visibleError && (
                <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
                  {visibleError}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full rounded-full bg-[#ff7900] px-5 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgb(255_121_0_/_0.35)]"
              >
                Continue
              </button>
            </form>
          ) : (
            <form onSubmit={verifyCode} className="mt-6">
              <h1 className="text-[1.75rem] font-extrabold tracking-tight">Two Step Verification</h1>
              <p className="mt-2 text-sm text-[#667085]">
                {`Confirming ${digitsOnly(phone, 15)} for this demo.`}
              </p>

              <div className="mt-5 rounded-2xl bg-[#f2f4f7] px-4 py-5 text-center">
                <p className="text-xs font-semibold tracking-wide text-[#667085] uppercase">
                  Sample code
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-[0.2em] text-[#101828]">
                  {demoCheckout.code}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-3.5 border-b border-neutral-200 py-2.5 focus-within:border-[#ff7900]">
                <ShieldCheck aria-hidden="true" className="size-6 shrink-0 text-[#ff7900]" />
                <div className="min-w-0 flex-1">
                  <label htmlFor="demo-code" className="block text-xs font-semibold">
                    Enter the sample code
                  </label>
                  <input
                    id="demo-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="6-digit sample code"
                    value={code}
                    onChange={(event) => setCode(digitsOnly(event.target.value, 6))}
                    className="w-full border-none bg-transparent py-1 text-base text-[#667085] outline-none placeholder:text-[#98a2b3]"
                  />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#1d4ed8]">
                This demo does not text a code. Type the sample code shown above.
              </p>

              {visibleError && (
                <p role="alert" className="mt-3 text-sm font-semibold text-red-600">
                  {visibleError}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="mt-5 w-full rounded-full bg-[#ff7900] px-5 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgb(255_121_0_/_0.35)] disabled:opacity-60"
              >
                {isPending ? 'Verifying…' : 'Verify & continue'}
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  setStep('auth')
                  setCode('')
                  setError('')
                }}
                className="mt-3 w-full py-3 text-sm font-semibold text-[#667085]"
              >
                Change number
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
