const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify"

interface TurnstileVerifyResponse {
  success: boolean
  "error-codes"?: string[]
  challenge_ts?: string
  hostname?: string
  action?: string
  cdata?: string
}

export interface TurnstileVerifyResult {
  success: boolean
  score?: number
  error?: string
}

export async function verifyTurnstile(
  token: string,
  expectedAction: string,
  remoteip?: string
): Promise<TurnstileVerifyResult> {
  const secretKey =
    process.env.TURNSTILE_SECRET || process.env.TURNSTILE_SECRET_KEY

  if (!secretKey) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[Turnstile] Server secret is missing; bypass is allowed only outside production.")
      return { success: true }
    }
    console.error("[Turnstile] Server secret is missing in production.")
    return { success: false, error: "Security verification is not configured." }
  }

  if (!token) {
    return { success: false, error: "Missing Turnstile verification" }
  }

  if (token.length > 2048) {
    return { success: false, error: "Invalid Turnstile verification" }
  }

  const approvedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES || "")
      .split(",")
      .map((hostname) => hostname.trim())
      .filter(Boolean)
  )

  if (approvedHostnames.size === 0) {
    console.error(
      "[Turnstile] TURNSTILE_HOSTNAMES is not configured."
    )
    return {
      success: false,
      error: "Security verification is not configured.",
    }
  }

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
        ...(remoteip ? { remoteip } : {}),
      }),
    })

    const data = (await response.json()) as TurnstileVerifyResponse

    if (!data.success) {
      console.warn(
        "[Turnstile] Verification failed:",
        data["error-codes"]?.join(", ")
      )
      return {
        success: false,
        error: "Security verification failed. Please try again.",
      }
    }

    if (data.action !== expectedAction) {
      console.warn(
        `[Turnstile] Action mismatch: expected "${expectedAction}", got "${data.action}"`
      )
      return {
        success: false,
        error: "Security verification expired. Please try again.",
      }
    }

    if (!data.hostname || !approvedHostnames.has(data.hostname)) {
      console.warn(
        `[Turnstile] Hostname mismatch: got "${data.hostname}"`
      )
      return {
        success: false,
        error: "Security verification is not valid for this site.",
      }
    }

    return { success: true }
  } catch (error) {
    console.error("[Turnstile] Verification error:", error)
    return {
      success: false,
      error: "Security verification is temporarily unavailable.",
    }
  }
}
