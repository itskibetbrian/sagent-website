import { NextRequest, NextResponse } from "next/server"
import { verifyTurnstile } from "@/lib/turnstile"
import { Resend } from "resend"

let _resend: Resend | null = null
function getResend() {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY)
  }
  return _resend
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    const { email, turnstileToken } = formData
    if (typeof email !== "string" || email.length > 254) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }
    const forwardedFor = request.headers.get("x-forwarded-for")
    const remoteip = forwardedFor?.split(",")[0]?.trim()

    const turnstileResult = await verifyTurnstile(
      turnstileToken || "",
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
    
    if (audienceId) {
      const { data, error } = await getResend().contacts.create({
        email: email,
        audienceId: audienceId,
      })

      if (error) {
        console.error("[Resend] Newsletter subscription error:", error)
        return NextResponse.json({ error: "We're unable to process your subscription right now. Please try again shortly." }, { status: 500 })
      }
    } else {
      console.warn("[Resend] RESEND_AUDIENCE_ID is not set. Cannot add subscriber:", email)
    }

    return NextResponse.json(
      { success: true, message: "Thanks for subscribing! Check your email for confirmation." },
      { status: 200 }
    )
  } catch (error) {
    console.error("[v0] Newsletter subscription error:", error)
    return NextResponse.json({ error: "We're unable to process your subscription right now. Please try again shortly." }, { status: 500 })
  }
}
