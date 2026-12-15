import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { auth, db } from "@/lib/firebase-admin"
import { enforceRateLimit, rateLimitResponse } from "@/lib/request-guards"

export async function POST(request: NextRequest) {
  try {
    const limit = await enforceRateLimit(request, "billing-portal", 10, 60 * 60 * 1000)
    if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds)

    const authorization = request.headers.get("authorization") || ""
    const match = authorization.match(/^Bearer\s+(.+)$/i)
    if (!match) return NextResponse.json({ error: "Authentication required" }, { status: 401 })

    let identity
    try {
      identity = await auth.verifyIdToken(match[1], true)
    } catch {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 })
    }
    if (!identity.email || !identity.email_verified) {
      return NextResponse.json({ error: "A verified account is required" }, { status: 403 })
    }
    const email = identity.email.toLowerCase()

    // Look up customer ID from Firestore
    const docRef = db
      .collection("subscriptions")
      .doc(email.toLowerCase())
    const doc = await docRef.get()

    if (!doc.exists || !doc.data()?.stripeCustomerId) {
      return NextResponse.json(
        { error: "We couldn't find an active subscription associated with this email address." },
        { status: 404 }
      )
    }

    const stripeCustomerId = doc.data()!.stripeCustomerId

    const appUrl = process.env.NEXT_PUBLIC_APP_URL
    if (!appUrl || (process.env.NODE_ENV === "production" && !appUrl.startsWith("https://"))) {
      console.error("[Stripe] NEXT_PUBLIC_APP_URL must be configured with an HTTPS URL in production.")
      return NextResponse.json({ error: "Billing access is temporarily unavailable." }, { status: 503 })
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: stripeCustomerId,
      return_url: `${appUrl}/pricing`,
    })

    return NextResponse.json({ url: portalSession.url })
  } catch (error) {
    console.error("[Stripe] Portal session error:", error instanceof Error ? error.message : "Unknown error")
    return NextResponse.json(
      { error: "We're unable to access the billing portal right now. Please try again shortly." },
      { status: 500 }
    )
  }
}
