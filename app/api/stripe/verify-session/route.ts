import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { enforceRateLimit, rateLimitResponse } from "@/lib/request-guards"

export async function GET(request: NextRequest) {
  try {
    const limit = await enforceRateLimit(request, "verify-session", 30, 60 * 1000)
    if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds)
    const sessionId = request.nextUrl.searchParams.get("session_id")

    if (!sessionId || sessionId.length > 255 || !/^cs_(test|live)_/.test(sessionId)) {
      return NextResponse.json(
        { error: "A valid session_id is required" },
        { status: 400 }
      )
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.mode !== "subscription") {
      return NextResponse.json({ error: "Invalid checkout session" }, { status: 400 })
    }

    return NextResponse.json({
      plan: session.metadata?.plan || "monthly",
      status: session.payment_status,
    }, { headers: { "Cache-Control": "private, no-store, max-age=0" } })
  } catch (error) {
    console.error("[Stripe] Verify session error:", error)
    return NextResponse.json(
      { error: "We're unable to verify your session at this moment. Please try again shortly." },
      { status: 500 }
    )
  }
}
