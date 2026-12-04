export type Plan = {
  id: string
  name: string
  tag: string
  popular?: boolean
  priceLrd: number
  durationDays: number
  summary: string
  specs: string[]
}

export const siteConfig = {
  name: 'Satellite to Cell',
  operator: 'Maxit Liberia',
  currency: 'LRD',
  paymentProvider: 'Orange Money',
  description:
    'Satellite to Cell data plans. A presentation demo of a simulated Orange Money checkout. No payment is taken.',
  paymentNote:
    'This presentation uses a simulated checkout. The sample PIN and code are shown on the page. No payment is taken, and nothing is sent to a mobile-money account.',
} as const

/** Sample values shown on the checkout page. Checked only in the browser. */
export const demoCheckout = {
  pin: '1234',
  code: '482913',
} as const

export const plans: Plan[] = [
  {
    id: '5gb',
    name: '2.5GB Data',
    tag: 'New users only',
    priceLrd: 0,
    durationDays: 2,
    summary:
      'Experience our satellite service firsthand. Confirm its speed and reliability before committing to a paid plan.',
    specs: [
      '2.5GB total satellite data bundle',
      'Valid for 2 days from activation',
      'Free trial for new users only',
    ],
  },
  {
    id: '15gb',
    name: '15GB Data',
    tag: 'Light users',
    priceLrd: 70,
    durationDays: 7,
    summary:
      'Perfect for light browsing, messaging, and basic app usage throughout the week.',
    specs: [
      '15GB total satellite data bundle',
      'Valid for 7 days from activation',
      'Ideal for travellers or short projects',
    ],
  },
  {
    id: '35gb',
    name: '35GB Data',
    tag: 'Balanced',
    priceLrd: 250,
    durationDays: 14,
    summary:
      'Great for regular browsing, social media, and video calls over two weeks.',
    specs: [
      '35GB total satellite data bundle',
      'Valid for 14 days from activation',
      'Balanced option for active users',
    ],
  },
  {
    id: '50gb',
    name: '50GB Data',
    tag: 'Heavy use',
    priceLrd: 300,
    durationDays: 21,
    summary:
      'For heavier use: streaming, uploads, and online work for most of the month.',
    specs: [
      '50GB total satellite data bundle',
      'Valid for 21 days from activation',
      'Recommended for power users',
    ],
  },
  {
    id: 'unlimited',
    name: 'Monthly Unlimited',
    tag: 'Most popular',
    popular: true,
    priceLrd: 500,
    durationDays: 30,
    summary:
      'Unlimited satellite data for the full month, subject to fair use policies.',
    specs: [
      'Unlimited satellite data usage',
      'Valid for 30 days from activation',
      'Best for always-on connectivity',
    ],
  },
  {
    id: '5g',
    name: '5G Monthly Unlimited',
    tag: '5G coverage',
    priceLrd: 700,
    durationDays: 30,
    summary:
      'Premium 5G coverage with unlimited data for a full month. The fastest option available.',
    specs: [
      'Unlimited 5G coverage data usage',
      'Valid for 30 days from activation',
      'Best for always-on connectivity',
    ],
  },
]

export function findPlan(planId: string | undefined): Plan | undefined {
  return plans.find((plan) => plan.id === planId)
}

export function formatPrice(plan: Plan): string {
  return plan.priceLrd === 0 ? 'Free trial' : `${siteConfig.currency} ${plan.priceLrd}`
}

export function formatDuration(days: number): string {
  return `${days} ${days === 1 ? 'Day' : 'Days'}`
}
