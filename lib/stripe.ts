import Stripe from "stripe"

let _stripe: Stripe | null = null

function getStripe(): Stripe {
  if (_stripe) return _stripe

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY

  if (!stripeSecretKey) {
    throw new Error(
      "[Stripe] STRIPE_SECRET_KEY is not set. " +
      "Add it to your environment variables."
    )
  }
  if (process.env.NODE_ENV === "production" && /^(sk|rk)_test_/.test(stripeSecretKey)) {
    throw new Error("[Stripe] Test-mode API keys cannot be used in production.")
  }

  _stripe = new Stripe(stripeSecretKey, {
    apiVersion: "2026-05-27.dahlia" as any,
    typescript: true,
  })

  return _stripe
}



// Re-export as a callable getter — usage: stripe.customers.list(...)
// But callers use `stripe` as a Stripe instance, so we use a Proxy:
const handler: ProxyHandler<any> = {
  get(_target, prop) {
    return (getStripe() as any)[prop]
  },
}

export const stripe: Stripe = new Proxy({} as any, handler)

export const PLANS = {
  monthly: {
    lookupKey: "pro_monthly",
    name: "Pro Monthly",
    price: 2.49,
    interval: "month" as const,
  },
  yearly: {
    lookupKey: "pro_yearly",
    name: "Pro Yearly",
    price: 24.99,
    interval: "year" as const,
  },
} as const

export type PlanKey = keyof typeof PLANS

// Prices are resolved by lookup key so a price change in the Stripe dashboard
// does not require an env update or a deploy. The cache keeps Checkout from
// calling Stripe on every request; 5 minutes is short enough that a new price
// goes live quickly.
const PRICE_CACHE_TTL_MS = 5 * 60 * 1000
const priceIdCache = new Map<PlanKey, { id: string; expiresAt: number }>()

export async function resolvePriceId(plan: PlanKey): Promise<string> {
  const cached = priceIdCache.get(plan)
  if (cached && cached.expiresAt > Date.now()) return cached.id

  const lookupKey = PLANS[plan].lookupKey
  const prices = await stripe.prices.list({
    lookup_keys: [lookupKey],
    active: true,
    limit: 1,
  })

  const price = prices.data[0]
  if (!price) {
    throw new Error(
      `[Stripe] No active price found for lookup key "${lookupKey}". ` +
      `Create the price in the Stripe dashboard and set its lookup key.`
    )
  }

  priceIdCache.set(plan, {
    id: price.id,
    expiresAt: Date.now() + PRICE_CACHE_TTL_MS,
  })

  return price.id
}
