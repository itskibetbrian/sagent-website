import { NextRequest, NextResponse } from "next/server"
import { verifyTurnstile } from "@/lib/turnstile"
import { Resend } from "resend"
import { enforceRateLimit, getRequestClientAddress, rateLimitResponse, readJsonBody, RequestInputError } from "@/lib/request-guards"

let _resend: Resend | null = null
function getResend() {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY)
  }
  return _resend
}

export async function POST(request: NextRequest) {
  try {
    const limit = await enforceRateLimit(request, "newsletter", 5, 60 * 60 * 1000)
    if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds)
    const formData = await readJsonBody(request)
    if (!formData || typeof formData !== "object" || Array.isArray(formData)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
    }
    const { email, turnstileToken } = formData as Record<string, unknown>
    if (typeof email !== "string" || email.length > 254) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }
    const remoteip = getRequestClientAddress(request) || undefined

    const turnstileResult = await verifyTurnstile(
      typeof turnstileToken === "string" ? turnstileToken : "",
      "newsletter",
      remoteip
    )
    if (!turnstileResult.success) {
      return NextResponse.json(
        { error: turnstileResult.error || "Security verification failed" },
        { status: 403 }
      )
    }

    // Validate email
    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const audienceId = process.env.RESEND_AUDIENCE_ID
    
    if (!audienceId || !process.env.RESEND_API_KEY) {
      console.error("[Resend] Newsletter configuration is missing.")
      return NextResponse.json({ error: "Newsletter signup is temporarily unavailable." }, { status: 503 })
    }
    const { error } = await getResend().contacts.create({ email: email.trim().toLowerCase(), audienceId })
    if (error) {
      console.error("[Resend] Newsletter subscription error:", error)
      return NextResponse.json({ error: "We're unable to process your subscription right now. Please try again shortly." }, { status: 500 })
    }

    return NextResponse.json(
      { success: true, message: "Thanks for subscribing! Check your email for confirmation." },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof RequestInputError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    console.error("[v0] Newsletter subscription error:", error)
    return NextResponse.json({ error: "We're unable to process your subscription right now. Please try again shortly." }, { status: 500 })
  }
}
