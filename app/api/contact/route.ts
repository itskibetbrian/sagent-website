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
const contactEmail = process.env.CONTACT_EMAIL || "hello@gosagent.com"

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] || character)
}

export async function POST(request: NextRequest) {
  try {
    const limit = await enforceRateLimit(request, "contact", 5, 60 * 60 * 1000)
    if (!limit.allowed) return rateLimitResponse(limit.retryAfterSeconds)
    const formData = await readJsonBody(request)
    if (!formData || typeof formData !== "object" || Array.isArray(formData)) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
    }
    const { name, email, subject, message, turnstileToken } = formData as Record<string, unknown>
    const remoteip = getRequestClientAddress(request) || undefined

    const turnstileResult = await verifyTurnstile(
      typeof turnstileToken === "string" ? turnstileToken : "",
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

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 150 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields are invalid or too long" },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const safeName = escapeHtml(name.trim())
    const safeEmail = escapeHtml(email.trim())
    const cleanSubject = subject.trim().replace(/[\r\n]+/g, " ")
    const safeSubject = escapeHtml(cleanSubject)
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br/>")
    const fromEmail = process.env.CONTACT_FROM_EMAIL
    if (!fromEmail || !process.env.RESEND_API_KEY) {
      console.error("[Resend] Contact sender configuration is missing.")
      return NextResponse.json({ error: "Contact form is temporarily unavailable." }, { status: 503 })
    }

    const { data, error } = await getResend().emails.send({
      from: `Sagent Contact Form <${fromEmail}>`,
      to: [contactEmail],
      replyTo: email,
      subject: `[Sagent Contact] ${cleanSubject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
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
    if (error instanceof RequestInputError) {
      return NextResponse.json({ error: error.message }, { status: error.status })
    }
    console.error("[v0] Contact form error:", error)
    return NextResponse.json({ error: "We're unable to send your message right now. Please try again shortly." }, { status: 500 })
  }
}
