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
const contactEmail = process.env.CONTACT_EMAIL || "hello@gosagent.com"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    const { name, email, subject, message, turnstileToken } = formData
    const forwardedFor = request.headers.get("x-forwarded-for")
    const remoteip = forwardedFor?.split(",")[0]?.trim()

    const turnstileResult = await verifyTurnstile(
      turnstileToken || "",
      "contact",
      remoteip
    )
    if (!turnstileResult.success) {
      return NextResponse.json(
        { error: turnstileResult.error || "Security verification failed" },
        { status: 403 }
      )
    }

    // Validate form data
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const { data, error } = await getResend().emails.send({
      from: "Sagent Contact Form <onboarding@resend.dev>",
      to: [contactEmail],
      replyTo: email,
      subject: `[Sagent Contact] ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `
    })

    if (error) {
      console.error("[Resend] Contact form error:", error)
      return NextResponse.json({ error: "We're unable to send your message right now. Please try again shortly." }, { status: 500 })
    }

    return NextResponse.json(
      { success: true, message: "Thank you! We received your message and will get back to you soon." },
      { status: 200 }
    )
  } catch (error) {
    console.error("[v0] Contact form error:", error)
    return NextResponse.json({ error: "We're unable to send your message right now. Please try again shortly." }, { status: 500 })
  }
}
