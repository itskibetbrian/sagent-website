import { NextRequest, NextResponse } from "next/server"
import { stripe, resolvePriceId, type PlanKey } from "@/lib/stripe"
import { verifyTurnstile } from "@/lib/turnstile"
import { enforceRateLimit, getRequestClientAddress, rateLimitResponse, readJsonBody, RequestInputError } from "@/lib/request-guards"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const limit = await enforceRateLimit(request, "checkout", 10, 60 * 60 * 1000)
    if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds)
    const body = await readJsonBody(request)
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
    }
    const { email, plan, turnstileToken } = body as {
      email?: unknown
      plan?: unknown
      turnstileToken?: unknown
    }
    const remoteip = getRequestClientAddress(request) || undefined

    const turnstileResult = await verifyTurnstile(
      typeof turnstileToken === "string" ? turnstileToken : "",
      "checkout",
      remoteip
    )
    if (!turnstileResult.success) {
      return NextResponse.json(
        { error: turnstileResult.error || "Security verification failed" },
        { status: 403 }
      )
    }

    // Validate
    if (!email || !plan) {
      return NextResponse.json(
        { error: "Email and plan are required" },
        { status: 400 }
      )
    }

    if (typeof email !== "string" || email.length > 254) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }

    if (plan !== "monthly" && plan !== "yearly") {
      return NextResponse.json(
        { error: "Plan must be 'monthly' or 'yearly'" },
        { status: 400 }
      )
    }

    let priceId: string

    try {
      priceId = await resolvePriceId(plan as PlanKey)
    } catch (error) {
      console.error(`[Stripe] Price lookup failed for plan '${plan}':`, error)
      return NextResponse.json(
        { error: "We're unable to process subscriptions right now. Please try again shortly." },
        { status: 500 }
      )
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL
    if (!appUrl || (process.env.NODE_ENV === "production" && !appUrl.startsWith("https://"))) {
      console.error("[Stripe] NEXT_PUBLIC_APP_URL must be configured with an HTTPS URL in production.")
      return NextResponse.json({ error: "Checkout is temporarily unavailable." }, { status: 503 })
    }

    const sessionParams: Record<string, unknown> = {
      mode: "subscription" as const,
      payment_method_types: ["card"],
      client_reference_id: email.toLowerCase(),
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/pricing`,
      metadata: {
        plan,
        email: email.toLowerCase(),
      },
      subscription_data: {
        metadata: {
          plan,
          email: email.toLowerCase(),
          source: "stripe_web",
        },
      },
      allow_promotion_codes: true,
    }

    // Never attach an unauthenticated checkout to an existing customer. Doing
    // so could expose or reuse that customer's saved payment methods.
    sessionParams.customer_email = email.toLowerCase()

    const session = await stripe.checkout.sessions.create(
      sessionParams as Parameters<typeof stripe.checkout.sessions.create>[0]
    )

    return NextResponse.json({ url: session.url })
  } catch (error) {
    if (error instanceof RequestInputError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    console.error("[Stripe] Checkout session error:", error)
    return NextResponse.json(
      { error: "We're unable to process subscriptions right now. Please try again shortly." },
      { status: 500 }
    )
  }
}
